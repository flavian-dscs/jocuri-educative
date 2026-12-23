// 🏫 Importă lista oficială a școlilor (rețeaua școlară din SIIIR, publicată pe data.gov.ro) în
// server/date/scoli.json.gz, folosită la „Încercați gratuit” (județ → localitate → școală).
//
//   node scripts/scoli-import.mjs <fisier.csv> [--toate] [--data 2026-09-15]
//
// Fișierul: CSV (din Excel: „Salvare ca” → CSV UTF-8), cu separator „,” sau „;”. Coloanele se recunosc după
// nume, oricum ar fi scrise: cod SIIIR, denumire, județ, localitate, statut (PJ / AR), unitatea PJ
// (codul sau denumirea) și, dacă există, nivelurile de învățământ.
// Fără --toate păstrăm doar unitățile cu învățământ primar (sau, fără coloana de niveluri, tot ce nu e doar
// grădiniță, creșă, palat / club al copiilor).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const IESIRE = path.join(ROOT, 'server', 'date', 'scoli.json.gz');
const JUDETE = ['Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani', 'Brăila', 'Brașov', 'București', 'Buzău', 'Călărași', 'Caraș-Severin', 'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu', 'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș', 'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Sălaj', 'Satu Mare', 'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea'];

const fara = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const JUD = new Map(JUDETE.map((j) => [fara(j), j]));
JUD.set('municipiul bucuresti', 'București');
// prescurtările județelor (AB, AR, …, B pentru București), ca în exporturile SIIIR
const PRESC = { AB: 'Alba', AR: 'Arad', AG: 'Argeș', BC: 'Bacău', BH: 'Bihor', BN: 'Bistrița-Năsăud', BT: 'Botoșani', BR: 'Brăila', BV: 'Brașov', B: 'București', BZ: 'Buzău', CL: 'Călărași', CS: 'Caraș-Severin', CJ: 'Cluj', CT: 'Constanța', CV: 'Covasna', DB: 'Dâmbovița', DJ: 'Dolj', GL: 'Galați', GR: 'Giurgiu', GJ: 'Gorj', HR: 'Harghita', HD: 'Hunedoara', IL: 'Ialomița', IS: 'Iași', IF: 'Ilfov', MM: 'Maramureș', MH: 'Mehedinți', MS: 'Mureș', NT: 'Neamț', OT: 'Olt', PH: 'Prahova', SJ: 'Sălaj', SM: 'Satu Mare', SB: 'Sibiu', SV: 'Suceava', TR: 'Teleorman', TM: 'Timiș', TL: 'Tulcea', VL: 'Vâlcea', VS: 'Vaslui', VN: 'Vrancea' };
for (const [k, j] of Object.entries(PRESC)) JUD.set(k.toLowerCase(), j);
JUD.set('bucuresti municipiul', 'București');

/** CSV simplu, cu ghilimele; separatorul se ghicește din primul rând. */
export function citesteCsv(text) {
  text = text.replace(/^\uFEFF/, '');
  const prima = text.slice(0, text.indexOf('\n') + 1 || undefined);
  const sep = (prima.match(/;/g) || []).length > (prima.match(/,/g) || []).length ? ';' : ',';
  const randuri = [];
  let rand = [], camp = '', ghil = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (ghil) {
      if (c === '"' && text[i + 1] === '"') (camp += '"'), i++;
      else if (c === '"') ghil = false;
      else camp += c;
    } else if (c === '"') ghil = true;
    else if (c === sep) rand.push(camp), (camp = '');
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      rand.push(camp), (camp = '');
      if (rand.some((x) => x.trim())) randuri.push(rand);
      rand = [];
    } else camp += c;
  }
  if (camp || rand.length) (rand.push(camp), rand.some((x) => x.trim()) && randuri.push(rand));
  return randuri;
}

/** Găsește coloanele după nume. */
function coloane(cap) {
  const h = cap.map(fara);
  const gaseste = (...teste) => h.findIndex((x) => teste.some((t) => t(x)));
  const c = {
    cod: gaseste((x) => /cod/.test(x) && /siiir/.test(x) && !/pj|superior|coordonat/.test(x)),
    nume: gaseste((x) => /^denumire( unitate| scurta| lunga)?$/.test(x) || (/denumire/.test(x) && !/pj|superior|localitat|judet|coordonat/.test(x))),
    judet: gaseste((x) => /^judet/.test(x) || x === 'judetul'),
    localitate: gaseste((x) => /^localitate( superioara)?$/.test(x) && !/superioara/.test(x), (x) => /localitate/.test(x) && !/superioara|cod/.test(x)),
    statut: gaseste((x) => /^statut/.test(x) || /tip unitate pj|pj ar|^tip$/.test(x)),
    codPj: gaseste((x) => /cod/.test(x) && /pj|coordonat|superior/.test(x)),
    numePj: gaseste((x) => /denumire/.test(x) && /pj|coordonat|superior/.test(x) && !/localitat/.test(x)),
    niveluri: gaseste((x) => /nivel/.test(x)),
    tip: gaseste((x) => /tip unitate/.test(x) && !/pj/.test(x)),
    // CIF-ul unității cu personalitate juridică (cel normalizat, dacă există) și forma de proprietate
    cif: [(x) => /cif/.test(x) && /normalizat/.test(x), (x) => /cif pj/.test(x), (x) => /^(cif|cui|cod fiscal)\b/.test(x)].map((t) => h.findIndex(t)).find((i) => i >= 0) ?? -1,
    proprietate: gaseste((x) => /proprietate/.test(x)),
  };
  if (c.localitate < 0) c.localitate = gaseste((x) => /localitate superioara/.test(x));
  return c;
}

const NU_SCOALA = /gradinit|cresa|palatul copiilor|clubul copiilor|club sportiv|centrul judetean de resurse|casa corpului didactic|inspectoratul/;
const PRIMAR = /primar/;

export function transforma(randuri, { toate = false } = {}) {
  const ic = randuri.findIndex((r) => r.some((x) => /siiir/i.test(x)) && r.some((x) => /denumire/i.test(x)));
  if (ic < 0) throw new Error('Nu găsesc rândul cu numele coloanelor (trebuie să aibă „cod SIIIR” și „denumire”).');
  const c = coloane(randuri[ic]);
  for (const k of ['cod', 'nume', 'judet', 'localitate']) if (c[k] < 0) throw new Error(`Lipsește coloana „${k}”. Coloanele găsite: ${randuri[ic].join(' | ')}`);
  const v = (r, k) => (c[k] >= 0 ? String(r[c[k]] ?? '').trim() : '');
  const toateRand = randuri.slice(ic + 1);
  const numeDupaCod = new Map(toateRand.map((r) => [v(r, 'cod'), v(r, 'nume')]));
  const scoli = [];
  const vazute = new Set();
  let farajudet = 0;
  for (const r of toateRand) {
    const cod = v(r, 'cod');
    const nume = v(r, 'nume');
    if (!cod || !nume || vazute.has(cod)) continue;
    const j = JUD.get(fara(v(r, 'judet')).replace(/^judetul /, '')) || JUD.get(fara(v(r, 'judet')));
    if (!j) { farajudet++; continue; }
    if (!toate) {
      const niv = fara(v(r, 'niveluri'));
      if (niv ? !PRIMAR.test(niv) : NU_SCOALA.test(fara(`${nume} ${v(r, 'tip')}`))) continue;
    }
    const st = fara(v(r, 'statut'));
    const s = /\bar\b|arondat/.test(st) ? 'AR' : 'PJ';
    const p = s === 'AR' ? v(r, 'codPj') || null : null;
    const x = { c: cod, n: nume.replace(/\s+/g, ' '), j, l: v(r, 'localitate').replace(/\s+/g, ' '), s };
    if (p) x.p = p;
    const cif = v(r, 'cif').replace(/^ro/i, '').replace(/\D/g, '');
    if (/^\d{2,10}$/.test(cif) && !/^0+$/.test(cif)) x.f = cif;
    if (/privat/.test(fara(v(r, 'proprietate')))) x.pr = 1;
    if (s === 'AR') { const pn = v(r, 'numePj') || numeDupaCod.get(p); if (pn) x.pn = pn.replace(/\s+/g, ' '); }
    vazute.add(cod);
    scoli.push(x);
  }
  return { scoli, farajudet };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const fisier = args.find((a) => !a.startsWith('--'));
  if (!fisier) {
    console.error('Folosire: node scripts/scoli-import.mjs <fisier.csv> [--toate] [--data AAAA-LL-ZZ]');
    process.exit(1);
  }
  const di = args.indexOf('--data');
  const { scoli, farajudet } = transforma(citesteCsv(fs.readFileSync(fisier, 'utf8')), { toate: args.includes('--toate') });
  if (!scoli.length) throw new Error('Nicio școală găsită în fișier.');
  fs.mkdirSync(path.dirname(IESIRE), { recursive: true });
  const actualizata = di >= 0 ? args[di + 1] : new Date().toISOString().slice(0, 10);
  fs.writeFileSync(IESIRE, zlib.gzipSync(JSON.stringify({ actualizata, sursa: path.basename(fisier), scoli }), { level: 9 }));
  const pe = {};
  for (const s of scoli) pe[s.j] = (pe[s.j] || 0) + 1;
  console.log(`${scoli.length} școli (${scoli.filter((s) => s.s === 'PJ').length} PJ, ${scoli.filter((s) => s.s === 'AR').length} arondate) → ${path.relative(ROOT, IESIRE)} (${(fs.statSync(IESIRE).size / 1024).toFixed(0)} KB)`);
  console.log('Pe județe:', Object.entries(pe).sort((a, b) => a[0].localeCompare(b[0], 'ro')).map(([j, n]) => `${j} ${n}`).join(', '));
  const lipsa = JUDETE.filter((j) => !pe[j]);
  if (lipsa.length) console.log('⚠️  Județe fără nicio școală:', lipsa.join(', '));
  if (farajudet) console.log(`⚠️  ${farajudet} rânduri fără un județ recunoscut au fost sărite.`);
}
