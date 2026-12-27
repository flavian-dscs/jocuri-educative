'use strict';
// 🌙 Raportul de seară al grădiniței (Flavian, 27.12.2026: „îmi place direcția”).
// Educatoarea scrie tema zilei pentru grupă și bifează, la fiecare copil, cum a fost (starea, masa, somnul, câteva bife);
// AI-ul propune 3–5 rânduri pentru părinți, 2 întrebări de pus copilului pe drum spre casă și un joc de 5 minute pentru acasă.
// Educatoarea citește, schimbă ce vrea și abia apoi trimite: nimic nu pleacă singur la părinți.
// La AI nu pleacă niciun nume (copilul devine «COPILUL», ceilalți copii „un coleg”) și nicio alergie sau dată de sănătate.
// Fără cheie de AI, propunerea se face după un șablon. În textul pentru părinți nu se vinde nimic.
const crypto = require('node:crypto');
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const AI = require('./ai-centre');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_seara_grupa (
  grupa_id   INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  tema       TEXT NOT NULL DEFAULT '',
  activitati TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (grupa_id, zi)
);
CREATE TABLE IF NOT EXISTS gr_seara (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id      INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi            TEXT NOT NULL,
  stare         TEXT,
  masa          TEXT,
  somn          TEXT,
  bife          TEXT NOT NULL DEFAULT '[]',
  nota          TEXT NOT NULL DEFAULT '',
  text          TEXT NOT NULL DEFAULT '',
  intrebari     TEXT NOT NULL DEFAULT '[]',
  joc           TEXT NOT NULL DEFAULT '',
  ai            INTEGER NOT NULL DEFAULT 0,
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  trimis_la     TEXT,
  trimis_json   TEXT,
  citit_la      TEXT,
  UNIQUE (copil_id, zi)
);
CREATE INDEX IF NOT EXISTS idx_gr_seara_grupa ON gr_seara(grupa_id, zi);
`);

const ZILE_INAPOI = 7;
// fără acord de gen: grădinița nu ține genul copilului
const STARI = { vesel: { ic: '😊', nume: 'zi veselă' }, linistit: { ic: '🙂', nume: 'zi liniștită' }, obosit: { ic: '😴', nume: 'zi obositoare' }, suparat: { ic: '😟', nume: 'zi mai grea' } };
const MASA = { tot: 'a mâncat tot', parte: 'a mâncat o parte', deloc: 'n-a prea mâncat' };
const SOMN = { dormit: 'a dormit la prânz', odihnit: 's-a odihnit, fără să adoarmă', nu: 'nu a dormit' };
const BIFE = {
  participat: { ic: '🎨', nume: 'a lucrat cu drag la activități', bun: true },
  joaca: { ic: '🤝', nume: 's-a jucat frumos cu colegii', bun: true },
  ajutat: { ic: '💛', nume: 'a ajutat un coleg sau pe educatoare', bun: true },
  curios: { ic: '❓', nume: 'a pus multe întrebări', bun: true },
  nou: { ic: '🌱', nume: 'a încercat ceva nou', bun: true },
  povestit: { ic: '🗣️', nume: 'a povestit în fața grupei', bun: true },
  incurajare: { ic: '🫶', nume: 'a avut nevoie de încurajare', bun: false },
  dor: { ic: '🏠', nume: 'i-a fost dor de casă', bun: false },
  neintelegere: { ic: '🌦️', nume: 'a avut o mică neînțelegere cu un coleg', bun: false },
};
const NIVEL_VARSTA = { mica: '3–4 ani', mijlocie: '4–5 ani', mare: '5–6 ani', combinata: '3–6 ani' };

// jocuri de 5 minute pentru acasă, fără ecran, cu ce e prin casă (când nu e AI)
const JOCURI = [
  'Ce lipsește? Puneți pe masă 5 obiecte din casă. Copilul se uită, închide ochii, iar dumneavoastră ascundeți unul. Ghicește care lipsește? Apoi schimbați rolurile.',
  'Culoarea serii: copilul alege o culoare, apoi căutați împreună prin casă 5 lucruri de culoarea aceea. Numărați-le cu voce tare.',
  'Statuile: dansați pe o melodie veselă. Când opriți muzica, toată lumea rămâne nemișcată ca o statuie. Cine se mișcă, spune o glumă.',
  'Povestea pe rând: fiecare spune câte o propoziție dintr-o poveste nouă, începând cu „A fost odată un arici care…”.',
  'Pași de uriaș, pași de furnică: câți pași de uriaș sunt de la ușă până la masă? Dar pași de furnică? Copilul numără, dumneavoastră verificați.',
  'Sunetul de început: spuneți un cuvânt („masă”), copilul spune cu ce sunet începe și găsește alt cuvânt care începe la fel.',
  'Ce e în săculeț? Puneți un obiect într-un săculeț sau o șosetă mare. Copilul îl ghicește doar pipăindu-l.',
  'Oglinda: copilul face mișcări încet, iar dumneavoastră le imitați ca într-o oglindă. După un minut, schimbați rolurile.',
];

// ---------------------------------------------------------------- acces
/** Raportul îl scriu educatoarele grupei și directorul. */
function poateScrie(user, g, gr) {
  if (G.eConducere(g)) return true;
  return g.role === 'profesor' && !!one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ? AND user_id = ?', gr.id, user.id);
}
function ziua(zi) {
  const azi = G.azi();
  const z = G.eData(zi) ? zi : azi;
  if (z > azi || z < G.ziPlus(azi, -ZILE_INAPOI)) throw new HttpError(400, `Raportul de seară se scrie pentru azi sau pentru cele ${ZILE_INAPOI} zile de dinainte.`);
  return z;
}

// ---------------------------------------------------------------- citire
const json = (s, implicit) => { try { return JSON.parse(s); } catch { return implicit; } };
const continut = (r) => JSON.stringify({ stare: r.stare, masa: r.masa, somn: r.somn, bife: json(r.bife, []), nota: r.nota, text: r.text, intrebari: json(r.intrebari, []), joc: r.joc });
function stareRaport(r) {
  if (!r || !r.text) return 'gol';
  if (!r.trimis_la) return 'netrimis';
  return r.trimis_json && r.trimis_json !== continut(r) ? 'schimbat' : 'trimis';
}
const raportOut = (r) => r && ({
  id: r.id, stare: r.stare, masa: r.masa, somn: r.somn, bife: json(r.bife, []), nota: r.nota, text: r.text,
  intrebari: json(r.intrebari, []), joc: r.joc, ai: !!r.ai, trimis_la: r.trimis_la, citit: !!r.citit_la, actualizat_la: r.actualizat_la,
});
const ziGrupei = (gr, zi) => one('SELECT tema, activitati FROM gr_seara_grupa WHERE grupa_id = ? AND zi = ?', gr.id, zi) || { tema: '', activitati: '' };

function lista(user, g, gr, zi) {
  const z = ziua(zi);
  const prezenta = new Map(all('SELECT copil_id, prezent FROM gr_prezenta WHERE zi = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', z, gr.id).map((p) => [p.copil_id, !!p.prezent]));
  const rap = new Map(all('SELECT * FROM gr_seara WHERE grupa_id = ? AND zi = ?', gr.id, z).map((r) => [r.copil_id, r]));
  const copii = G.copiiGrupei(gr.id).map((c) => {
    const r = rap.get(c.id);
    return { id: c.id, prenume: c.prenume, nume: c.nume, prezent: prezenta.has(c.id) ? prezenta.get(c.id) : null, raport: raportOut(r) || null, stare_raport: stareRaport(r) };
  });
  return {
    zi: z, azi: G.azi(), zi_grupei: ziGrupei(gr, z), copii, poate_scrie: poateScrie(user, g, gr), ai: AI.disponibil(),
    are_somn: gr.program !== 'normal',
    optiuni: { stari: STARI, masa: MASA, somn: SOMN, bife: BIFE },
    gata: copii.filter((c) => ['netrimis', 'schimbat'].includes(c.stare_raport)).length,
  };
}

// ---------------------------------------------------------------- scriere
function salveazaZiGrupei(user, g, gr, b) {
  if (!poateScrie(user, g, gr)) throw new HttpError(403, 'Raportul de seară îl scriu educatoarele grupei și directorul.');
  const z = ziua(b.zi);
  run('INSERT INTO gr_seara_grupa (grupa_id, zi, tema, activitati) VALUES (?, ?, ?, ?) ON CONFLICT (grupa_id, zi) DO UPDATE SET tema = excluded.tema, activitati = excluded.activitati',
    gr.id, z, G.nume1(b.tema, 120), G.curat(b.activitati, 1000));
  return ziGrupei(gr, z);
}
function valori(b, vechi = {}) {
  const alege = (v, opt, mesaj) => {
    if (v == null || v === '') return null;
    if (!opt[v]) throw new HttpError(400, mesaj);
    return String(v);
  };
  const intrebari = Array.isArray(b.intrebari) ? b.intrebari.map((x) => G.curat(x, 200)).filter(Boolean).slice(0, 3) : json(vechi.intrebari || '[]', []);
  return {
    stare: b.stare !== undefined ? alege(b.stare, STARI, 'Starea nu este validă.') : vechi.stare ?? null,
    masa: b.masa !== undefined ? alege(b.masa, MASA, 'Alegerea pentru masă nu este validă.') : vechi.masa ?? null,
    somn: b.somn !== undefined ? alege(b.somn, SOMN, 'Alegerea pentru somn nu este validă.') : vechi.somn ?? null,
    bife: Array.isArray(b.bife) ? [...new Set(b.bife.map(String).filter((k) => BIFE[k]))] : json(vechi.bife || '[]', []),
    nota: b.nota !== undefined ? G.curat(b.nota, 600) : vechi.nota || '',
    text: b.text !== undefined ? G.curat(b.text, 1500) : vechi.text || '',
    intrebari,
    joc: b.joc !== undefined ? G.curat(b.joc, 600) : vechi.joc || '',
  };
}
function copilul(gr, cid) {
  return G.copilDinGrupa(gr, cid);
}
function salveaza(user, g, gr, cid, b) {
  if (!poateScrie(user, g, gr)) throw new HttpError(403, 'Raportul de seară îl scriu educatoarele grupei și directorul.');
  const c = copilul(gr, cid);
  const z = ziua(b.zi);
  const vechi = one('SELECT * FROM gr_seara WHERE copil_id = ? AND zi = ?', c.id, z) || {};
  const v = valori(b, vechi);
  run(`INSERT INTO gr_seara (org_id, grupa_id, copil_id, zi, stare, masa, somn, bife, nota, text, intrebari, joc, ai, actualizat_de, actualizat_la)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT (copil_id, zi) DO UPDATE SET stare = excluded.stare, masa = excluded.masa, somn = excluded.somn, bife = excluded.bife, nota = excluded.nota,
         text = excluded.text, intrebari = excluded.intrebari, joc = excluded.joc, ai = CASE WHEN excluded.ai = 1 THEN 1 ELSE gr_seara.ai END,
         actualizat_de = excluded.actualizat_de, actualizat_la = excluded.actualizat_la`,
  g.id, gr.id, c.id, z, v.stare, v.masa, v.somn, JSON.stringify(v.bife), v.nota, v.text, JSON.stringify(v.intrebari), v.joc, b.ai ? 1 : 0, user.id);
  let r = one('SELECT * FROM gr_seara WHERE copil_id = ? AND zi = ?', c.id, z);
  if (b.trimite) r = trimite(r);
  return { raport: raportOut(r), stare_raport: stareRaport(r) };
}
function trimite(r) {
  if (!r.text) throw new HttpError(400, 'Raportul e gol: scrieți întâi câteva rânduri (sau apăsați „✨ Scrie propunerea”).');
  run("UPDATE gr_seara SET trimis_la = datetime('now'), trimis_json = ?, citit_la = NULL WHERE id = ?", continut(r), r.id);
  return one('SELECT * FROM gr_seara WHERE id = ?', r.id);
}
function trimiteTot(user, g, gr, zi) {
  if (!poateScrie(user, g, gr)) throw new HttpError(403, 'Raportul de seară îl scriu educatoarele grupei și directorul.');
  const z = ziua(zi);
  const l = all('SELECT r.* FROM gr_seara r JOIN gr_copii c ON c.id = r.copil_id WHERE r.grupa_id = ? AND r.zi = ? AND c.activ = 1', gr.id, z)
    .filter((r) => ['netrimis', 'schimbat'].includes(stareRaport(r)));
  for (const r of l) trimite(r);
  return l.length;
}

// ---------------------------------------------------------------- ✨ propunerea
const SYSTEM = `Ești asistentul unei educatoare de grădiniță din România (copii de 3–6 ani). Scrii, în limba română, raportul de seară pe care educatoarea îl trimite părinților unui copil.
Reguli:
- „text”: 3–5 propoziții scurte, calde și simple, către părinți, cu „dumneavoastră”. Ce a făcut copilul azi și cum a fost, ca o educatoare care îl cunoaște bine.
- În loc de numele copilului scrie exact «COPILUL». Nu inventa nume pentru copil, colegi sau alte persoane.
- Folosește DOAR faptele primite (tema zilei, activitățile grupei, bifele și notițele educatoarei). Nu inventa întâmplări. Nu pune etichete și nu da diagnostice.
- Ce n-a mers bine spui blând, pe scurt, fără să dramatizezi.
- Nu știi dacă e băiat sau fată: scrie fără acord de gen (de exemplu „a avut o zi veselă”, „s-a jucat”, nu „a fost vesel”).
- „intrebari”: exact 2 întrebări scurte, deschise, pe care părintele le pune copilului pe drum spre casă, legate de tema și activitățile zilei (nu „A fost frumos?”, ci „Ce ai construit azi din cuburi?”). Scrise către copil, cu „tu”.
- „joc”: un joc de cel mult 5 minute pentru acasă, fără ecran, cu lucruri care sunt în orice casă, legat de tema zilei. 2–3 propoziții, către părinte.
- Fără emoji, fără salut, fără semnătură. Nu recomanda aplicații, produse, abonamente sau cumpărături.`;
const SCHEMA = {
  type: 'object', additionalProperties: false, required: ['text', 'intrebari', 'joc'],
  properties: { text: { type: 'string' }, intrebari: { type: 'array', items: { type: 'string' } }, joc: { type: 'string' } },
};

function fapte(gr, c, v, zg, altii) {
  const ascunde = (t) => AI.faraNume(t, c, altii);
  return [
    `Copil de ${c.varsta ? `${c.varsta} ani` : NIVEL_VARSTA[gr.nivel] || '3–6 ani'}, ${G.NIVELURI[gr.nivel]?.toLowerCase() || 'grădiniță'}.`,
    `Tema zilei: ${ascunde(zg.tema) || '(nescrisă)'}`,
    `Ce s-a făcut azi la grupă: ${ascunde(zg.activitati) || '(nescris)'}`,
    v.stare ? `Starea zilei: ${STARI[v.stare].nume}.` : null,
    v.masa ? `Masa de prânz: ${MASA[v.masa]}.` : null,
    v.somn ? `Somnul: ${SOMN[v.somn]}.` : null,
    `Bifele educatoarei: ${v.bife.map((k) => BIFE[k].nume).join('; ') || '(niciuna)'}.`,
    v.nota ? `Notița educatoarei: ${ascunde(v.nota)}` : null,
  ].filter(Boolean).join('\n');
}
function sablon(gr, c, v, zg) {
  const p = c.prenume;
  const parti = [];
  parti.push(zg.tema ? `Azi am vorbit la grupă despre „${zg.tema}”.` : 'Azi a fost o zi plină la grădiniță.');
  if (zg.activitati) { const a = zg.activitati.replace(/\.$/, ''); parti.push(`Ce am făcut: ${a.charAt(0).toLowerCase()}${a.slice(1)}.`); }
  const bune = v.bife.filter((k) => BIFE[k].bun).map((k) => BIFE[k].nume);
  if (bune.length) parti.push(`${p} ${bune.join(', ')}.`);
  if (v.stare) parti.push(`A avut o ${STARI[v.stare].nume}.`);
  const masa = [v.masa ? MASA[v.masa] : null, v.somn ? SOMN[v.somn] : null].filter(Boolean);
  if (masa.length) parti.push(`La prânz ${masa.join(' și ')}.`);
  const mai = v.bife.filter((k) => !BIFE[k].bun).map((k) => BIFE[k].nume);
  if (mai.length) parti.push(`Să știți că ${mai.join(' și ')}; ne ocupăm cu blândețe și mâine.`);
  if (v.nota) parti.push(v.nota);
  const tema = zg.tema || 'azi';
  const h = crypto.createHash('sha1').update(`${gr.id}|${c.id}|${G.azi()}`).digest()[0];
  return {
    text: parti.join(' ').slice(0, 1500),
    intrebari: [zg.tema ? `Ce ai aflat azi despre ${tema.toLowerCase()}?` : 'Ce ți-a plăcut cel mai mult azi la grădiniță?', 'Cu cine te-ai jucat azi și ce ați făcut împreună?'],
    joc: JOCURI[h % JOCURI.length],
  };
}
async function propune(user, g, gr, cid, b) {
  if (!poateScrie(user, g, gr)) throw new HttpError(403, 'Raportul de seară îl scriu educatoarele grupei și directorul.');
  const c = copilul(gr, cid);
  const z = ziua(b.zi);
  const vechi = one('SELECT * FROM gr_seara WHERE copil_id = ? AND zi = ?', c.id, z) || {};
  const v = valori(b, vechi);
  const zg = ziGrupei(gr, z);
  if (!AI.disponibil()) return { ...sablon(gr, c, v, zg), sursa: 'sablon' };
  AI.limita(user.id, G.azi());
  const altii = all('SELECT prenume, nume FROM gr_copii WHERE grupa_id = ? AND id != ?', gr.id, c.id);
  const r = await AI.cere({ system: SYSTEM, user: `${fapte(gr, c, v, zg, altii)}\n\nScrie „text”, cele 2 „intrebari” și „joc”.`, schema: SCHEMA });
  const intrebari = (Array.isArray(r.intrebari) ? r.intrebari : []).map((x) => AI.cuNume(x, c.prenume, 200)).filter(Boolean).slice(0, 2);
  return { text: AI.cuNume(r.text, c.prenume), intrebari, joc: AI.cuNume(r.joc, c.prenume, 600), sursa: 'ai' };
}

// ---------------------------------------------------------------- pentru părinte
/** Rapoartele trimise (ultimele 7), în varianta trimisă. */
function pentruParinte(c) {
  return all('SELECT * FROM gr_seara WHERE copil_id = ? AND trimis_la IS NOT NULL ORDER BY zi DESC LIMIT 7', c.id).map((rand) => {
    const t = json(rand.trimis_json, {});
    const zg = ziGrupei({ id: rand.grupa_id }, rand.zi);
    return {
      id: rand.id, zi: rand.zi, tema: zg.tema, text: t.text || '', intrebari: t.intrebari || [], joc: t.joc || '', citit: !!rand.citit_la,
      stare: t.stare && STARI[t.stare] ? STARI[t.stare] : null,
      masa: t.masa ? MASA[t.masa] : null, somn: t.somn ? SOMN[t.somn] : null,
      bife: (t.bife || []).filter((k) => BIFE[k]?.bun).map((k) => ({ ic: BIFE[k].ic, nume: BIFE[k].nume })),
    };
  });
}
function citit(c, id) {
  const r = one('SELECT id, citit_la FROM gr_seara WHERE id = ? AND copil_id = ? AND trimis_la IS NOT NULL', Number(id), c.id);
  if (!r) throw new HttpError(404, 'Raportul nu mai există.');
  if (!r.citit_la) run("UPDATE gr_seara SET citit_la = datetime('now') WHERE id = ?", r.id);
}

module.exports = { STARI, MASA, SOMN, BIFE, JOCURI, poateScrie, lista, salveazaZiGrupei, salveaza, trimiteTot, propune, sablon, pentruParinte, citit };
