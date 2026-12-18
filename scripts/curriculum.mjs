#!/usr/bin/env node
// Stadiul lecțiilor animate față de programa școlară oficială.
//
// Citește lista lecțiilor din programele școlare (curriculum/programe/*.json — trunchi comun,
// curriculum/optionale/*.json — opționale din oferta națională) și lecțiile animate
// (public/js/lectii-animate/*.mjs, câmpul LECTIE.programa = id-urile lecțiilor din programă pe care
// le acoperă). Scrie curriculum/STADIU.md (lista de bifat, pe clase și discipline) și
// curriculum/stadiu.json (aceleași date, pentru aplicație).
//
//   node scripts/curriculum.mjs             regenerează STADIU.md și stadiu.json
//   node scripts/curriculum.mjs --verifica  doar verifică (id-uri necunoscute, fișiere neactualizate)
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAD = join(dirname(fileURLToPath(import.meta.url)), '..');
const CURR = join(RAD, 'curriculum');
const LECTII = join(RAD, 'public', 'js', 'lectii-animate');
const AUDIO = join(RAD, 'public', 'audio', 'lectii');
const NUME_CLASE = ['Clasa pregătitoare', 'Clasa I', 'Clasa a II-a', 'Clasa a III-a', 'Clasa a IV-a'];
const SCURT = ['CP', 'I', 'II', 'III', 'IV'];
// un opțional poate fi pentru mai multe clase (ex. „un an în CP–II”): câmpul `clase` din programă
const eticheta = (d) => (d.clase?.length > 1 ? `Clasele ${SCURT[Math.min(...d.clase)]}–${SCURT[Math.max(...d.clase)]}` : NUME_CLASE[d.clasa]);
// ordinea disciplinelor în tabele (cheile din programe)
const ORDINE = ['romana', 'matematica', 'stiinte', 'istorie', 'geografie', 'civica', 'dezvoltare', 'limba-moderna', 'arte', 'muzica', 'educatie-fizica', 'joc-miscare'];

const citesteJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
// verdictul comparației fiecărei lecții animate cu programa (curriculum/verificare.json)
const VERIFICARE = existsSync(join(CURR, 'verificare.json')) ? JSON.parse(readFileSync(join(CURR, 'verificare.json'), 'utf8')) : [];
const verdict = (id) => VERIFICARE.find((v) => v.lectie === id) || null;
const fisiere = (d) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')).sort() : []);

/** Programele: o intrare pe (clasă, disciplină), din trunchi comun și din opționale. */
function programe() {
  const toate = [];
  for (const [dosar, tip] of [['programe', 'trunchi comun'], ['optionale', 'opțional']])
    for (const f of fisiere(join(CURR, dosar))) {
      const p = citesteJson(join(CURR, dosar, f));
      toate.push({ ...p, tip: p.tip || tip, fisier: `${dosar}/${f}` });
    }
  const ord = (p) => { const i = ORDINE.indexOf(p.materie); return i < 0 ? 99 : i; };
  return toate.sort((a, b) => (a.tip === b.tip ? 0 : a.tip === 'trunchi comun' ? -1 : 1) || ord(a) - ord(b) || String(a.disciplina).localeCompare(String(b.disciplina), 'ro') || a.clasa - b.clasa);
}

/** Lecțiile animate scrise (publicate = în LISTA din index.mjs; restul sunt în lucru).
 * Variantele Complete (`<id>-complet.mjs`, cu LECTIE.baza) nu sunt lecții în plus: doar marchează lecția De bază (🚀). */
async function lectiiAnimate() {
  const { LISTA, COMPLETE = [] } = await import(pathToFileURL(join(LECTII, 'index.mjs')).href);
  const out = [];
  for (const f of readdirSync(LECTII).filter((f) => f.endsWith('.mjs') && !['index.mjs', 'comun.mjs'].includes(f)).sort()) {
    const { LECTIE } = await import(pathToFileURL(join(LECTII, f)).href);
    if (!LECTIE || LECTIE.baza) continue;
    out.push({
      id: LECTIE.id, titlu: LECTIE.titlu, clasa: LECTIE.clasa, materie: LECTIE.materie,
      programa: LECTIE.programa || [],
      publicata: LISTA.includes(LECTIE.id),
      complet: COMPLETE.includes(LECTIE.id) && existsSync(join(LECTII, `${LECTIE.id}-complet.mjs`)),
      voci: existsSync(join(AUDIO, LECTIE.id, 'voci.json')),
    });
  }
  return out;
}

function construieste(progs, animate) {
  const cunoscute = new Map();
  for (const p of progs) for (const u of p.unitati) for (const l of u.lectii) {
    if (cunoscute.has(l.id)) throw new Error(`id dublat în programe: ${l.id} (${p.fisier})`);
    cunoscute.set(l.id, l);
  }
  const erori = [];
  const acopera = new Map(); // id programă -> [lecții animate]
  for (const a of animate) for (const id of a.programa) {
    if (!cunoscute.has(id)) erori.push(`${a.id}: id necunoscut în programa: ${id}`);
    else acopera.set(id, [...(acopera.get(id) || []), a]);
  }
  const stare = (id) => {
    const a = acopera.get(id) || [];
    if (a.some((x) => x.publicata)) return 'gata';
    return a.length ? 'lucru' : 'de-facut';
  };
  const discipline = progs.map((p) => {
    const unitati = p.unitati.map((u) => ({
      titlu: u.titlu, domeniu: u.domeniu || null,
      lectii: u.lectii.map((l) => ({ id: l.id, titlu: l.titlu, stare: stare(l.id), animate: (acopera.get(l.id) || []).map((a) => a.id) })),
    }));
    const lectii = unitati.flatMap((u) => u.lectii);
    return {
      clasa: p.clasa, clase: p.clase || null, materie: p.materie, disciplina: p.disciplina, tip: p.tip, ore: p.ore_pe_saptamana ?? null,
      sursa: p.sursa || null, fisier: p.fisier, unitati,
      total: lectii.length, gata: lectii.filter((l) => l.stare === 'gata').length, lucru: lectii.filter((l) => l.stare === 'lucru').length,
    };
  });
  const faraProgram = animate.filter((a) => !a.programa.length).map((a) => ({ id: a.id, titlu: a.titlu, clasa: a.clasa, materie: a.materie, publicata: a.publicata }));
  for (const v of VERIFICARE) if (!animate.some((a) => a.id === v.lectie)) erori.push(`verificare.json: lecție animată necunoscută: ${v.lectie}`);
  const deCorectat = VERIFICARE.filter((v) => v.verdict !== 'ok');
  return { discipline, faraProgram, erori, animate, deCorectat };
}

const procent = (g, t) => (t ? `${Math.round((100 * g) / t)}%` : '–');
const ancora = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 -]/g, '').trim().replace(/ +/g, '-');

function markdown({ discipline, faraProgram, animate, deCorectat }) {
  const r = [];
  const complete = new Set(animate.filter((a) => a.complet).map((a) => a.id)); // au și varianta Completă
  const total = discipline.reduce((s, d) => s + d.total, 0), gata = discipline.reduce((s, d) => s + d.gata, 0);
  r.push('# Stadiul lecțiilor față de programa școlară', '');
  r.push('> Fișier generat de `node scripts/curriculum.mjs`. Nu-l edita de mână: bifele vin din lecțiile animate');
  r.push('> (câmpul `programa` din `LECTIE`), iar lista de lecții din `curriculum/programe/` și `curriculum/optionale/`.', '');
  r.push(`**${gata} din ${total} lecții din programă au lecție animată publicată (${procent(gata, total)}).**`, '');
  r.push('Legendă: `[x]` lecție animată publicată · 🟡 lecție scrisă, încă nepublicată (fără voci sau neverificată) · `[ ]` de făcut · ⚠️ lecția animată acoperă doar parțial programa (vezi „Lecții animate de corectat”) · 🚀 are și varianta Completă (lecția pe larg).', '');

  for (const tip of ['trunchi comun', 'opțional']) {
    const ds = discipline.filter((d) => d.tip === tip);
    if (!ds.length) continue;
    r.push(`## ${tip === 'trunchi comun' ? 'Rezumat — trunchi comun' : 'Rezumat — opționale'}`, '');
    r.push(`| Disciplina | ${SCURT.join(' | ')} | Total |`, `|---|${SCURT.map(() => '---:').join('|')}|---:|`);
    const nume = [...new Set(ds.map((d) => d.disciplina))];
    for (const n of nume) {
      const pe = ds.filter((d) => d.disciplina === n);
      const cel = SCURT.map((_, c) => { const d = pe.find((x) => x.clasa === c); return d ? `[${d.gata}/${d.total}](#${ancora(`${eticheta(d)} ${d.disciplina}`)})` : (pe.some((x) => x.clase?.includes(c)) ? '↔' : ''); });
      const g = pe.reduce((s, d) => s + d.gata, 0), t = pe.reduce((s, d) => s + d.total, 0);
      r.push(`| ${n} | ${cel.join(' | ')} | ${g}/${t} |`);
    }
    r.push('');
  }

  for (const tip of ['trunchi comun', 'opțional']) {
    const ds = discipline.filter((d) => d.tip === tip);
    if (!ds.length) continue;
    r.push(`## ${tip === 'trunchi comun' ? 'Trunchi comun' : 'Opționale (oferta națională)'}`, '');
    for (let c = 0; c <= 4; c++) {
      const dc = ds.filter((d) => d.clasa === c);
      if (!dc.length) continue;
      for (const d of dc) {
        r.push(`### ${eticheta(d)} · ${d.disciplina}`, '');
        const det = [`${d.gata}/${d.total} gata`];
        if (d.lucru) det.push(`${d.lucru} în lucru`);
        if (d.ore != null) det.push(`${d.ore} ${d.ore === 1 ? 'oră' : 'ore'}/săptămână`);
        if (d.sursa?.act) det.push(d.sursa.url ? `[${d.sursa.act}](${d.sursa.url.replace(/ /g, "%20")})` : d.sursa.act);
        r.push(det.join(' · '), '');
        for (const u of d.unitati) {
          r.push(`**${u.titlu}**`, '');
          for (const l of u.lectii) {
            const film = l.animate.length ? ` → 🎬 ${l.animate.map((x) => `\`${x}\`${complete.has(x) ? ' 🚀' : ''}${verdict(x) && verdict(x).verdict !== 'ok' ? ' ⚠️' : ''}`).join(', ')}` : '';
            r.push(`- [${l.stare === 'gata' ? 'x' : ' '}] ${l.stare === 'lucru' ? '🟡 ' : ''}${l.titlu} <sub>\`${l.id}\`</sub>${film}`);
          }
          r.push('');
        }
      }
    }
  }

  if (deCorectat.length) {
    r.push('## Lecții animate de corectat', '');
    r.push('Rezultatul comparației cu programa (`curriculum/verificare.json`); ⚠️ în listele de mai sus. După corectare, verdictul devine `ok`.', '');
    for (const v of deCorectat) r.push(`- \`${v.lectie}\` — **${v.verdict}**: ${v.observatii}`);
    r.push('');
  }
  if (faraProgram.length) {
    r.push('## Lecții animate fără legătură cu programa', '');
    r.push('Lecții animate care nu au încă `programa` completat (sau sunt în afara programei: opționale vechi, recapitulări).', '');
    for (const a of faraProgram) r.push(`- \`${a.id}\` — ${a.titlu} (${NUME_CLASE[a.clasa] ?? a.clasa}, ${a.materie})${a.publicata ? '' : ' · nepublicată'}`);
    r.push('');
  }
  const faraVoci = animate.filter((a) => a.publicata && !a.voci);
  if (faraVoci.length) r.push('## Publicate fără voci', '', ...faraVoci.map((a) => `- \`${a.id}\``), '');
  return r.join('\n');
}

const progs = programe();
const animate = await lectiiAnimate();
const st = construieste(progs, animate);
const md = markdown(st);
const json = JSON.stringify({ discipline: st.discipline, faraProgram: st.faraProgram, deCorectat: st.deCorectat }, null, 1) + '\n';
const fMd = join(CURR, 'STADIU.md'), fJson = join(CURR, 'stadiu.json');

if (process.argv.includes('--verifica')) {
  const probleme = [...st.erori];
  if (!existsSync(fMd) || readFileSync(fMd, 'utf8') !== md) probleme.push('curriculum/STADIU.md nu e la zi: rulează node scripts/curriculum.mjs');
  if (!existsSync(fJson) || readFileSync(fJson, 'utf8') !== json) probleme.push('curriculum/stadiu.json nu e la zi: rulează node scripts/curriculum.mjs');
  if (probleme.length) { console.error(probleme.join('\n')); process.exit(1); }
  console.log('curriculum: în regulă');
} else {
  if (st.erori.length) { console.error(st.erori.join('\n')); process.exit(1); }
  writeFileSync(fMd, md);
  writeFileSync(fJson, json);
  const total = st.discipline.reduce((s, d) => s + d.total, 0), gata = st.discipline.reduce((s, d) => s + d.gata, 0);
  console.log(`${st.discipline.length} programe, ${total} lecții în programă, ${gata} gata. Scris: curriculum/STADIU.md, curriculum/stadiu.json`);
}
