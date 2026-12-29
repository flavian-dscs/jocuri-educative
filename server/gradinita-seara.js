'use strict';
// 🌙 Raportul de seară al grădiniței (Flavian, 27.12.2026: „îmi place direcția”).
// Educatoarea scrie tema zilei pentru grupă și bifează, la fiecare copil, cum a fost (starea, masa, somnul, câteva bife);
// AI-ul propune 3–5 rânduri pentru părinți, 2 întrebări de pus copilului pe drum spre casă și un joc de 5 minute pentru acasă.
// Educatoarea citește, schimbă ce vrea și abia apoi trimite: nimic nu pleacă singur la părinți.
// La AI nu pleacă niciun nume (copilul devine «COPILUL», ceilalți copii „un coleg”) și nicio alergie sau dată de sănătate.
// Fără cheie de AI, propunerea se face după un șablon. În textul pentru părinți nu se vinde nimic.
// 🎒 Același raport la after-school (AS4): animatorul, copii de la CP la clasa a IV-a, alte bife (temele, concentrarea),
// temele notate la „📚 Temele” intră singure în propunere, iar în locul jocului de 5 minute e „Seara, 10 minute acasă”.
const crypto = require('node:crypto');
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const AI = require('./ai-centre');
const A = require('./after-school');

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
// 🎒 bifele after-school-ului (copii de școală, după ore)
const BIFE_AS = {
  concentrat: { ic: '🎯', nume: 'a lucrat concentrat la teme', bun: true },
  fara_ajutor: { ic: '💪', nume: 'a rezolvat ceva greu fără ajutor', bun: true },
  citit: { ic: '📖', nume: 'a citit cu plăcere', bun: true },
  ajutat: { ic: '💛', nume: 'a ajutat un coleg', bun: true },
  joaca: { ic: '🤝', nume: 's-a jucat frumos cu colegii', bun: true },
  nou: { ic: '🌱', nume: 'a încercat ceva nou', bun: true },
  incurajare: { ic: '🫶', nume: 'a avut nevoie de încurajare la teme', bun: false },
  graba: { ic: '⏱️', nume: 's-a grăbit la teme', bun: false },
  pauza: { ic: '😴', nume: 'a avut nevoie de o pauză după școală', bun: false },
  neintelegere: { ic: '🌦️', nume: 'a avut o mică neînțelegere cu un coleg', bun: false },
};
const eAS = (tip) => tip === 'after_school';
const bifePentru = (tip) => (eAS(tip) ? BIFE_AS : BIFE);
// seara, 10 minute acasă, fără ecran (când nu e AI): pentru CP–II și pentru III–IV
const ACASA_MICI = [
  'Cititorul serii: copilul alege o carte și vă citește cu voce tare o jumătate de pagină. La final, întrebați-l doar: „Ce crezi că se întâmplă mai departe?”.',
  'Calculul din bucătărie: puneți pe masă câteva linguri sau mere. Spuneți „Am 7, iau 3. Câte rămân?”, apoi copilul vă dă și el o problemă dumneavoastră.',
  'Cuvântul ascuns: spuneți un cuvânt pe silabe („ma-și-nă”), copilul îl ghicește, apoi bate din palme silabele altui cuvânt pentru dumneavoastră.',
  'Lista de cumpărături: copilul scrie, cum știe, 3 lucruri de care e nevoie în casă. Citiți lista împreună și lăudați orice literă scrisă frumos.',
  'Ceasul din casă: căutați împreună un ceas. Copilul spune cât e ora acum și cât va fi peste o oră.',
];
const ACASA_MARI = [
  'Cititorul serii: copilul citește cu voce tare o pagină dintr-o carte aleasă de el. La final vă spune, în două propoziții, ce s-a întâmplat.',
  'Tabla înmulțirii pe sărite: aruncați o minge ușoară (sau un ghem de șosete) și spuneți „6 ori 7”; copilul răspunde și vă aruncă una înapoi.',
  'Dictarea de 5 cuvinte: spuneți 5 cuvinte din lecția de azi, copilul le scrie, apoi le verifică singur în carte.',
  'Problema de la cină: inventați împreună o problemă cu ce e pe masă („Avem 3 farfurii cu câte 4 biscuiți…”) și rezolvați-o pe rând.',
  'Harta casei: copilul desenează din memorie planul unei camere, cu ușa și fereastra, și arată unde e nordul (dacă știe).',
];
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
    return { id: c.id, prenume: c.prenume, nume: c.nume, prezent: prezenta.has(c.id) ? prezenta.get(c.id) : null, raport: raportOut(r) || null, stare_raport: stareRaport(r), ...(eAS(g.tip) ? { teme: A.temeCopil(c, z) } : {}) };
  });
  return {
    zi: z, azi: G.azi(), zi_grupei: ziGrupei(gr, z), copii, poate_scrie: poateScrie(user, g, gr), ai: AI.disponibil(),
    are_somn: gr.program !== 'normal',
    optiuni: { stari: STARI, masa: MASA, somn: SOMN, bife: bifePentru(g.tip) },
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
function valori(b, vechi = {}, tip = 'gradinita') {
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
    bife: Array.isArray(b.bife) ? [...new Set(b.bife.map(String).filter((k) => bifePentru(tip)[k]))] : json(vechi.bife || '[]', []),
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
  const v = valori(b, vechi, g.tip);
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
  require('./notificari-familii').raportCentru(r); // 🔔 familia: raportul e gata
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
const SYSTEM_AS = `Ești asistentul unui animator de after-school din România (copii de școală primară, de la clasa pregătitoare la clasa a IV-a). Scrii, în limba română, raportul de seară pe care animatorul îl trimite părinților unui copil.
Reguli:
- „text”: 3–5 propoziții scurte, calde și simple, către părinți, cu „dumneavoastră”: cum au mers temele de azi, ce a exersat copilul, ce a mers bine și, blând, la ce mai are nevoie de ajutor.
- În loc de numele copilului scrie exact «COPILUL». Nu inventa nume pentru copil, colegi sau alte persoane.
- Folosește DOAR faptele primite (temele notate, activitatea zilei, bifele și notițele animatorului). Nu inventa întâmplări, note sau calificative. Nu compara copilul cu alți copii. Nu pune etichete și nu da diagnostice.
- Nu știi dacă e băiat sau fată: scrie fără acord de gen (de exemplu „a lucrat concentrat”, „a avut nevoie de ajutor”, nu „a fost atent”).
- „intrebari”: exact 2 întrebări scurte, deschise, pe care părintele le pune copilului pe drum spre casă, legate de temele sau activitatea zilei („Ce problemă ți s-a părut cea mai grea azi?”). Scrise către copil, cu „tu”.
- „joc”: „Seara, 10 minute acasă”: o activitate de cel mult 10 minute, fără ecran, cu lucruri din orice casă, care ajută la ce a rămas de lucru sau la ce s-a exersat azi, potrivită clasei copilului. 2–3 propoziții, către părinte. Nu e încă o temă: e ceva scurt și plăcut.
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
/** Faptele pentru after-school: clasa, temele notate, activitatea zilei, bifele și notița. */
function fapteAS(c, v, zg, altii, zi) {
  const ascunde = (t) => AI.faraNume(t, c, altii);
  const teme = A.temeCopil(c, zi);
  return [
    `Copil de ${G.CLASE[c.clasa] || 'școală primară'}, la after-school după ore.`,
    `Temele de azi: ${teme.length ? teme.map((t) => (t.materie === 'toate' ? 'nu a avut teme' : `${t.materie_text}: ${t.stare_text.replace(/^\S+ /, '').toLowerCase()}${t.ajutor ? `, ${t.ajutor_text.toLowerCase()}` : ', fără ajutor'}${t.nota ? ` (${ascunde(t.nota)})` : ''}`)).join('; ') : '(nenotate)'}`,
    `Activitatea zilei, după teme: ${ascunde(zg.tema) || '(nescrisă)'}`,
    `Ce s-a mai făcut azi: ${ascunde(zg.activitati) || '(nescris)'}`,
    v.stare ? `Starea zilei: ${STARI[v.stare].nume}.` : null,
    v.masa ? `Prânzul: ${MASA[v.masa]}.` : null,
    `Bifele animatorului: ${v.bife.map((k) => BIFE_AS[k]?.nume).filter(Boolean).join('; ') || '(niciuna)'}.`,
    v.nota ? `Notița animatorului: ${ascunde(v.nota)}` : null,
  ].filter(Boolean).join('\n');
}
function sablonAS(gr, c, v, zg, zi) {
  const p = c.prenume;
  const parti = [];
  const teme = A.temeCopil(c, zi).filter((t) => t.materie !== 'toate');
  const gata = teme.filter((t) => t.stare === 'gata').map((t) => t.materie_text);
  const rest = teme.filter((t) => t.stare !== 'gata' && t.stare !== 'fara');
  if (gata.length) parti.push(`Azi ${p} și-a terminat temele la ${gata.join(', ')}.`);
  else if (!teme.length) parti.push('Azi a fost o zi bună la after-school.');
  for (const t of rest) parti.push(`La ${t.materie_text} ${t.stare === 'partial' ? 'a lucrat o parte' : 'a rămas de lucru pentru acasă'}${t.nota ? `: ${t.nota.replace(/\.$/, '')}` : ''}.`);
  const ajutor = teme.filter((t) => t.ajutor).map((t) => t.materie_text);
  if (ajutor.length) parti.push(`A avut nevoie de ajutor la ${ajutor.join(', ')}; lucrăm în continuare împreună.`);
  if (zg.tema) parti.push(`După teme: ${zg.tema.replace(/\.$/, '')}.`);
  const bune = v.bife.filter((k) => BIFE_AS[k]?.bun).map((k) => BIFE_AS[k].nume);
  if (bune.length) parti.push(`${p} ${bune.join(', ')}.`);
  const mai = v.bife.filter((k) => BIFE_AS[k] && !BIFE_AS[k].bun).map((k) => BIFE_AS[k].nume);
  if (mai.length) parti.push(`Să știți că ${mai.join(' și ')}.`);
  if (v.nota) parti.push(v.nota);
  const lista = (c.clasa ?? 3) >= 3 ? ACASA_MARI : ACASA_MICI;
  const h = crypto.createHash('sha1').update(`${gr.id}|${c.id}|${zi}`).digest()[0];
  return {
    text: parti.join(' ').slice(0, 1500),
    intrebari: [rest.length ? `Ce ți-a rămas de făcut la ${rest[0].materie_text.toLowerCase()}?` : 'Ce temă ți-a plăcut cel mai mult azi?', zg.tema ? 'Ce ai făcut azi după teme?' : 'Cu cine te-ai jucat azi după teme?'],
    joc: lista[h % lista.length],
  };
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
  const as = eAS(g.tip);
  const v = valori(b, vechi, g.tip);
  const zg = ziGrupei(gr, z);
  if (!AI.disponibil()) return { ...(as ? sablonAS(gr, c, v, zg, z) : sablon(gr, c, v, zg)), sursa: 'sablon' };
  AI.limita(user.id, G.azi());
  const altii = all('SELECT prenume, nume FROM gr_copii WHERE grupa_id = ? AND id != ?', gr.id, c.id);
  const r = await AI.cere({ system: as ? SYSTEM_AS : SYSTEM, user: `${as ? fapteAS(c, v, zg, altii, z) : fapte(gr, c, v, zg, altii)}\n\nScrie „text”, cele 2 „intrebari” și „joc”.`, schema: SCHEMA });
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
      bife: (t.bife || []).filter((k) => bifePentru(c.tip)[k]?.bun).map((k) => ({ ic: bifePentru(c.tip)[k].ic, nume: bifePentru(c.tip)[k].nume })),
    };
  });
}
function citit(c, id) {
  const r = one('SELECT id, citit_la FROM gr_seara WHERE id = ? AND copil_id = ? AND trimis_la IS NOT NULL', Number(id), c.id);
  if (!r) throw new HttpError(404, 'Raportul nu mai există.');
  if (!r.citit_la) run("UPDATE gr_seara SET citit_la = datetime('now') WHERE id = ?", r.id);
}

module.exports = { STARI, MASA, SOMN, BIFE, BIFE_AS, JOCURI, ACASA_MICI, ACASA_MARI, poateScrie, lista, salveazaZiGrupei, salveaza, trimiteTot, propune, sablon, sablonAS, pentruParinte, citit };
