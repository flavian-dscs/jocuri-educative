// 🏝️ Ținutul Meșterilor: replicile de înregistrat (personajele vorbesc DOAR cu voci înregistrate, niciodată sintetic).
// Strânge tot ce poate rosti jocul: dialogurile (dialog.json, cu vorbitorul fiecărei replici), fișa de început (🔊 Ascultă),
// pașii misiunilor („🧭 Ce fac acum?”: text + de ce) și întrebările de măsurat. Le taie în propoziții exact cum le caută
// jocul (fără emoji: deRostit din public/js/motor/dialog.mjs; apoi public/js/voce-inregistrata.mjs) și spune care au deja fișier.
//
//   node scripts/tinutul-voci.mjs                 → rezumatul (câte are fiecare personaj, câte lipsesc)
//   node scripts/tinutul-voci.mjs <iesire.json>   → și lista Kooli în formatul „colecteaza” din scripts/voci-texte.mjs
//                                                   ({ limba, text, sursa }), de dat mai departe la `voci-texte.mjs aplica`
import { readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { propozitii, cale } from '../public/js/voce-inregistrata.mjs';
import { deRostit } from '../public/js/motor/dialog.mjs';

const RAD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RAD, 'public', 'jocuri-mari', 'tinutul-mesterilor');
const citeste = async (f) => JSON.parse(await readFile(path.join(DOSAR, f), 'utf8'));
const [joc, misiuni, dialog] = await Promise.all([citeste('joc.json'), citeste('misiuni.json'), citeste('dialog.json')]);

const replici = []; // { cine, text, sursa }
for (const [id, d] of Object.entries(dialog)) for (const n of d.noduri) if (n.cine) replici.push({ cine: n.cine, text: n.text, sursa: `dialog ${id}` });
replici.push({ cine: 'kooli', text: [joc.intro.scop, joc.intro.inveti, joc.intro.poveste].join(' '), sursa: 'fișa de început' });
for (const m of misiuni)
  for (const p of m.pasi) {
    replici.push({ cine: 'kooli', text: `${p.text}. ${p.de_ce}`, sursa: `Ce fac acum? ${m.id}` });
    if (p.intrebare) replici.push({ cine: 'kooli', text: p.intrebare.text, sursa: `întrebarea ${m.id}/${p.id}` });
  }
replici.push({ cine: 'kooli', text: 'Ai ajutat pe toată lumea. Acum construiește ce vrei pe insulă.', sursa: 'Câmpia gata' });

const exista = (f) => access(path.join(RAD, 'public', f)).then(() => true, () => false);
const pe = {};
const kooli = [];
const vazut = new Set();
for (const r of replici)
  for (const p of propozitii(deRostit(r.text))) {
    const voce = r.cine === 'kooli' ? 'M' : r.cine;
    const k = `${voce}|${p}`;
    if (vazut.has(k)) continue;
    vazut.add(k);
    const are = await exista(await cale('ro', p, voce));
    (pe[r.cine] ||= { total: 0, lipsa: 0 }).total++;
    if (!are) pe[r.cine].lipsa++;
    if (r.cine === 'kooli' && !are) kooli.push({ limba: 'ro', text: p, sursa: `tinutul: ${r.sursa}` });
  }
for (const [cine, n] of Object.entries(pe)) console.log(`${cine.padEnd(8)} ${n.total} propoziții, ${n.lipsa} fără înregistrare${cine === 'kooli' ? '' : ' (personajul nu are încă un dosar de voce: rămân scrise)'}`);
if (process.argv[2]) {
  await writeFile(process.argv[2], JSON.stringify(kooli, null, 1));
  console.log(`→ ${kooli.length} propoziții Kooli de înregistrat în ${process.argv[2]}`);
}
