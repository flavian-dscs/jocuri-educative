'use strict';
// 💶 Tabelul lunar pentru stimulentul educațional și pentru „Masă sănătoasă” (grădinița de stat) și
// 🚀 trusa de pornire a directorului (orice grădiniță).
//
// Stimulentul: directorul bifează, la fiecare copil, „primește stimulentul educațional”. Nu păstrăm nimic altceva despre
// familie (venituri, ancheta socială, tichetele): doar bifa. Din prezența deja notată ies, pe lună: zilele prezent, zilele
// absent cu motivul notat de educatoare (boală / alt motiv) și fără motiv notat. Dacă absența e motivată (cu adeverință
// medicală sau cererea părintelui) se scrie de mână, în coloana goală „Absențe motivate”: aplicația nu știe ce acte s-au adus.
// Masă sănătoasă: bifa „primește masa din program”, apoi porțiile = zilele prezent, pe zi și pe lună.
// E un TABEL DE LUCRU, nu documentul oficial: formatul cerut îl dau primăria (DAS) și ISJ; regulile de acordare sunt ale
// legii (Legea 248/2015 și normele ei) și nu le aplică aplicația (nu hotărăște cine primește stimulentul).
//
// Trusa de pornire: pașii unui director nou, fiecare „făcut / nefăcut” după datele reale din portal.
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const CSV = require('./csv');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_stimulent (
  copil_id      INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  stimulent     INTEGER NOT NULL DEFAULT 0,
  masa          INTEGER NOT NULL DEFAULT 0,
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS gr_pornire (
  org_id  INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  ascunsa INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS gr_bilete_tiparite (
  grupa_id INTEGER PRIMARY KEY REFERENCES gr_grupe(id) ON DELETE CASCADE,
  la       TEXT NOT NULL DEFAULT (datetime('now'))
);
`);
// 👀 când a deschis familia pagina ultima dată (doar data; pentru trusa de pornire: câte familii au deschis linkul)
if (!db.prepare('PRAGMA table_info(gr_copii)').all().some((c) => c.name === 'vazut_la')) db.exec('ALTER TABLE gr_copii ADD COLUMN vazut_la TEXT');

const ETICHETA = 'Tabel de lucru, nu documentul oficial; verificați formatul cerut de primărie/ISJ';
const ALT_MOTIV = ['invoire', 'familie', 'altul'];

/** Doar la grădinița de stat (nu la privată, nu la after-school). */
function doarStat(g) {
  if (g.tip !== 'gradinita' || g.privat) throw new HttpError(404, 'Tabelul pentru stimulentul educațional și „Masă sănătoasă” este pentru grădinițele de stat.');
}
const veziTabel = (g) => { if (!['director', 'secretariat', 'contabilitate'].includes(g.role)) throw new HttpError(403, 'Tabelul îl văd directorul, secretariatul și contabilitatea.'); };

function zileLuna(orgId, luna) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(luna))) throw new HttpError(400, 'Luna nu este validă.');
  const de = `${luna}-01`;
  const pana = G.ziPlus(`${G.ziPlus(de, 32).slice(0, 8)}01`, -1);
  const libere = new Set(all('SELECT zi FROM gr_zile_libere WHERE org_id = ? AND zi BETWEEN ? AND ?', orgId, de, pana).map((r) => r.zi));
  const zile = [];
  for (let d = de; d <= pana; d = G.ziPlus(d, 1)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay()) && !libere.has(d)) zile.push(d);
  return { de, pana, zile };
}

/** Tabelul unei grupe pe o lună: fiecare copil cu bifele și zilele, apoi porțiile „Masă sănătoasă” pe zi. */
function tabel(gr, luna) {
  const { de, pana, zile } = zileLuna(gr.org_id, luna);
  const notate = new Set(all('SELECT zi FROM gr_zi_notata WHERE grupa_id = ? AND zi BETWEEN ? AND ?', gr.id, de, pana).map((r) => r.zi));
  const copii = G.copiiGrupei(gr.id);
  const p = all('SELECT copil_id, zi, prezent, motiv FROM gr_prezenta WHERE zi BETWEEN ? AND ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', de, pana, gr.id);
  const set = new Set(zile);
  const portii = Object.fromEntries(zile.map((z) => [z, 0]));
  const randuri = copii.map((c, i) => {
    const s = one('SELECT stimulent, masa FROM gr_stimulent WHERE copil_id = ?', c.id) || { stimulent: 0, masa: 0 };
    const ale = p.filter((x) => x.copil_id === c.id && set.has(x.zi));
    const prezent = ale.filter((x) => x.prezent);
    const absent = ale.filter((x) => !x.prezent);
    if (s.masa) for (const x of prezent) portii[x.zi]++;
    return {
      nr: i + 1, id: c.id, prenume: c.prenume, nume: c.nume, stimulent: !!s.stimulent, masa: !!s.masa,
      prezent: prezent.length,
      absent: absent.length,
      absent_boala: absent.filter((x) => x.motiv === 'boala').length,
      absent_alt_motiv: absent.filter((x) => ALT_MOTIV.includes(x.motiv)).length,
      absent_fara_motiv: absent.filter((x) => !x.motiv).length,
      nenotat: zile.filter((z) => z <= G.azi() && !ale.some((x) => x.zi === z)).length,
      portii_masa: s.masa ? prezent.length : 0,
    };
  });
  return {
    luna, grupa: { id: gr.id, nume: gr.nume }, eticheta: ETICHETA,
    zile, zile_notate: zile.filter((z) => notate.has(z)).length,
    copii: randuri,
    stimulent: randuri.filter((r) => r.stimulent).length,
    masa: { copii: randuri.filter((r) => r.masa).length, zile: zile.map((z) => ({ zi: z, portii: portii[z] })), total: Object.values(portii).reduce((a, b) => a + b, 0) },
  };
}
/** Grupele din tabel: directorul și secretariatul pe toate, contabilitatea pe toate (doar citește). */
const grupeleOrg = (g) => all(`SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${G.ORDINE_GRUPE()}`, g.id);
function grupaOrg(g, id) {
  const gr = one('SELECT * FROM gr_grupe WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
  if (!gr) throw new HttpError(404, 'Grupa nu există.');
  return gr;
}
/** Bifele unui copil (doar directorul): stimulentul și „Masă sănătoasă”. Nimic altceva despre familie. */
function bifeaza(user, g, copilId, b) {
  const c = one('SELECT * FROM gr_copii WHERE id = ? AND org_id = ? AND activ = 1', Number(copilId), g.id);
  if (!c) throw new HttpError(404, 'Copilul nu există.');
  const v = one('SELECT stimulent, masa FROM gr_stimulent WHERE copil_id = ?', c.id) || { stimulent: 0, masa: 0 };
  const stimulent = 'stimulent' in b ? (b.stimulent ? 1 : 0) : v.stimulent;
  const masa = 'masa' in b ? (b.masa ? 1 : 0) : v.masa;
  run(`INSERT INTO gr_stimulent (copil_id, stimulent, masa, actualizat_de) VALUES (?, ?, ?, ?)
       ON CONFLICT (copil_id) DO UPDATE SET stimulent = excluded.stimulent, masa = excluded.masa, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`, c.id, stimulent, masa, user.id);
  return { id: c.id, stimulent: !!stimulent, masa: !!masa };
}
/** „Masă sănătoasă” pentru toată grupa (bifat sau nu), dintr-o apăsare. */
function masaGrupa(user, g, gr, da) {
  for (const c of G.copiiGrupei(gr.id)) bifeaza(user, g, c.id, { masa: !!da });
}

const COLOANE = ['Grupa', 'Nr.', 'Copilul', 'Stimulent educațional', 'Zile de grădiniță în lună', 'Zile notate', 'Prezent', 'Absent: boală', 'Absent: alt motiv notat', 'Absent: fără motiv notat', 'Absențe motivate (de completat)', 'Masă sănătoasă', 'Porții Masă sănătoasă'];
/** CSV-ul lunii (o grupă sau toate), pentru Excel; ultimul rând spune că e un tabel de lucru. */
function csv(g, luna, grupaId) {
  const grupe = grupaId ? [grupaOrg(g, grupaId)] : grupeleOrg(g);
  const rows = [COLOANE];
  for (const gr of grupe) {
    const t = tabel(gr, luna);
    for (const r of t.copii) rows.push([gr.nume, r.nr, `${r.prenume} ${r.nume}`.trim(), r.stimulent ? 'da' : '', t.zile.length, t.zile_notate, r.prezent, r.absent_boala, r.absent_alt_motiv, r.absent_fara_motiv, '', r.masa ? 'da' : '', r.portii_masa]);
  }
  rows.push([`${ETICHETA}.`]);
  const nume = `stimulent-masa-${luna}${grupe.length === 1 ? `-${grupe[0].nume}` : ''}.csv`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/-+/g, '-');
  return { nume, text: CSV.csv(rows) };
}

// ---------------------------------------------------------------- 🚀 trusa de pornire (directorul)
function datele(g) {
  const o = one('SELECT name, city, county, address, phone FROM organizations WHERE id = ?', g.id);
  return { name: o.name || '', city: o.city || '', county: o.county || '', address: o.address || '', phone: o.phone || '' };
}
/** Datele grădiniței (numele, localitatea, județul, adresa și telefonul grădiniței, nu ale copiilor): apar pe scrisoare. */
function salveazaDatele(g, b) {
  const name = G.nume1(b.name, 120);
  if (name.length < 3) throw new HttpError(400, 'Scrieți numele grădiniței.');
  const telefon = G.nume1(b.phone, 30);
  if (telefon && !/^[0-9 +().\/-]{6,30}$/.test(telefon)) throw new HttpError(400, 'Telefonul are doar cifre (și spații, +, -).');
  run('UPDATE organizations SET name = ?, city = ?, county = ?, address = ?, phone = ? WHERE id = ?', name, G.nume1(b.city, 80) || null, G.nume1(b.county, 60) || null, G.nume1(b.address, 160) || null, telefon || null, g.id);
  return datele(g);
}
const AC = () => require('./gradinita-acorduri');
/** Pașii trusei, fiecare cu „făcut” după datele reale și linkul spre pagina lui. */
function pasi(g, B = '/gradinita') {
  const d = datele(g);
  const grupe = grupeleOrg(g);
  const cuCopii = grupe.filter((gr) => one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', gr.id).n);
  const faraEd = grupe.filter((gr) => !one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ?', gr.id));
  const goale = grupe.filter((gr) => !cuCopii.includes(gr));
  const copii = one('SELECT COUNT(*) AS n FROM gr_copii WHERE org_id = ? AND activ = 1 AND grupa_id IS NOT NULL', g.id).n;
  const vazut = one('SELECT COUNT(*) AS n FROM gr_copii WHERE org_id = ? AND activ = 1 AND grupa_id IS NOT NULL AND vazut_la IS NOT NULL', g.id).n;
  const tiparite = cuCopii.filter((gr) => one('SELECT 1 AS x FROM gr_bilete_tiparite WHERE grupa_id = ?', gr.id));
  const azi = G.azi();
  const luni = G.luniDin(azi);
  const meniu = one('SELECT COUNT(DISTINCT zi) AS n FROM gr_meniu WHERE org_id = ? AND zi BETWEEN ? AND ?', g.id, luni, G.ziPlus(luni, 11)).n;
  const ac = AC().rezumat(g.id);
  const prima = one('SELECT MIN(z.zi) AS zi FROM gr_zi_notata z JOIN gr_grupe gr ON gr.id = z.grupa_id WHERE gr.org_id = ? AND gr.activ = 1', g.id).zi;
  const lipsa = [!d.city && 'localitatea', !d.address && 'adresa', !d.phone && 'telefonul'].filter(Boolean);
  const primaGrupa = (lista) => (lista[0] ? `${B}/grupa/${lista[0].id}` : `${B}/grupe`);
  return [
    { cheie: 'date', titlu: 'Datele grădiniței', facut: !lipsa.length, detaliu: `${lipsa.length ? `Lipsesc: ${lipsa.join(', ')}.` : `${d.name}, ${[d.address, d.city].filter(Boolean).join(', ')}.`}${B === '/gradinita' ? (g.privat ? ' Grădiniță privată (taxa lunară, opționalele, înscrierile online).' : ' Grădiniță de stat; dacă e privată, alegeți „Este grădiniță privată”, la „⚙️ Tipul grădiniței”, jos pe prima pagină.') : ''}`, link: `${B}/pornire#date` },
    { cheie: 'grupe', titlu: 'Grupele', facut: grupe.length > 0, detaliu: grupe.length ? `${grupe.length} ${grupe.length === 1 ? 'grupă' : 'grupe'}.` : 'Nicio grupă încă.', link: `${B}/grupe` },
    { cheie: 'educatoare', titlu: 'Educatoarele', facut: grupe.length > 0 && !faraEd.length, detaliu: !grupe.length ? 'Faceți întâi grupele.' : faraEd.length ? `Grupe fără educatoare: ${faraEd.map((x) => x.nume).join(', ')}.` : 'Fiecare grupă are educatoarea ei.', link: faraEd.length || !grupe.length ? `${B}/personal` : `${B}/grupe` },
    { cheie: 'copii', titlu: 'Copiii (importul din Excel)', facut: grupe.length > 0 && !goale.length, detaliu: !grupe.length ? 'Faceți întâi grupele.' : goale.length ? `Grupe fără copii: ${goale.map((x) => x.nume).join(', ')}.` : `${copii} copii în ${grupe.length} ${grupe.length === 1 ? 'grupă' : 'grupe'}.`, link: goale.length ? `${primaGrupa(goale)}/copii` : `${primaGrupa(grupe)}/copii` },
    { cheie: 'linkuri', titlu: 'Linkurile părinților', facut: cuCopii.length > 0 && (tiparite.length === cuCopii.length || vazut * 2 >= copii), detaliu: !cuCopii.length ? 'Adăugați întâi copiii.' : `Biletele tipărite: ${tiparite.length} din ${cuCopii.length} ${cuCopii.length === 1 ? 'grupă' : 'grupe'} · ${vazut} din ${copii} familii au deschis pagina.`, link: `${primaGrupa(cuCopii.filter((x) => !tiparite.includes(x)).length ? cuCopii.filter((x) => !tiparite.includes(x)) : cuCopii)}/copii` },
    { cheie: 'meniu', titlu: 'Meniul săptămânii', facut: meniu > 0, detaliu: meniu ? `Meniul are ${meniu} ${meniu === 1 ? 'zi trecută' : 'zile trecute'} în săptămâna aceasta și în cea care vine.` : 'Meniul săptămânii acesteia nu e trecut.', link: `${B}/meniu` },
    { cheie: 'acorduri', titlu: 'Acordurile părinților', facut: ac.acorduri > 0, detaliu: ac.acorduri ? `${ac.acorduri} ${ac.acorduri === 1 ? 'acord' : 'acorduri'} · ${ac.raspuns_la_toate} din ${ac.copii} familii au răspuns la toate.` : 'Lista acordurilor e goală.', link: `${B}/acorduri` },
    { cheie: 'prima_zi', titlu: 'Prima zi: prezența', facut: !!prima, detaliu: prima ? `Prima prezență notată: ${prima.split('-').reverse().join('.')}.` : 'Prezența nu a fost notată încă.', link: cuCopii.length ? primaGrupa(cuCopii) : `${B}/grupe` },
  ];
}
// 🎒 Trusa și la after-school (SARCINI r. 237): aceiași pași, cu cuvintele after-school-ului; în locul meniului, 🚶 orele
// de la școli (tura), iar prima zi se bifează și cu sosirile notate.
function pasiAS(g, B) {
  const p = pasi(g, B);
  const cop = one('SELECT COUNT(*) AS n FROM gr_copii WHERE org_id = ? AND activ = 1 AND grupa_id IS NOT NULL', g.id).n;
  const cuOre = cop ? one('SELECT COUNT(*) AS n FROM as_orar o JOIN gr_copii c ON c.id = o.copil_id WHERE c.org_id = ? AND c.activ = 1 AND c.grupa_id IS NOT NULL AND (o.z1 IS NOT NULL OR o.z2 IS NOT NULL OR o.z3 IS NOT NULL OR o.z4 IS NOT NULL OR o.z5 IS NOT NULL)', g.id).n : 0;
  const sosire = one('SELECT MIN(p.zi) AS zi FROM as_preluare p JOIN gr_copii c ON c.id = p.copil_id WHERE c.org_id = ?', g.id).zi;
  return p.map((x) => {
    const y = { ...x, detaliu: x.detaliu.replace(/grădiniț(a|ei)/g, (m, e) => (e === 'ei' ? 'after-school-ului' : 'after-school-ul')).replace(/educatoare(a)?/g, (m, a) => (a ? 'animatorul' : 'animator')) };
    if (x.cheie === 'date') return { ...y, titlu: 'Datele after-school-ului', detaliu: y.detaliu.replace(/ Grădiniță.*$/, '') };
    if (x.cheie === 'educatoare') return { ...y, titlu: 'Animatorii' };
    if (x.cheie === 'linkuri') return { ...y, titlu: 'Linkurile familiilor' };
    if (x.cheie === 'meniu') return { cheie: 'tura', titlu: 'Orele de la școli (tura)', facut: cop > 0 && cuOre * 2 >= cop, detaliu: !cop ? 'Adăugați întâi copiii.' : `Orele de ieșire de la școală: ${cuOre} din ${cop} copii.`, link: `${B}/tura/orele` };
    if (x.cheie === 'prima_zi') return { ...y, titlu: 'Prima zi: sosirile', facut: x.facut || !!sosire, detaliu: x.facut || !sosire ? y.detaliu.replace('Prezența nu a fost notată încă.', 'Sosirile nu au fost notate încă.') : `Prima sosire notată: ${sosire.split('-').reverse().join('.')}.` };
    return y;
  });
}
function pornire(g, B) {
  const p = B === '/after-school' ? pasiAS(g, B) : pasi(g, B);
  return { pasi: p, facuti: p.filter((x) => x.facut).length, total: p.length, ascunsa: !!one('SELECT ascunsa FROM gr_pornire WHERE org_id = ?', g.id)?.ascunsa, date: datele(g) };
}
/** Pentru prima pagină: doar cifrele. */
function rezumatPornire(g, B = '/gradinita') {
  const p = B === '/after-school' ? pasiAS(g, B) : pasi(g, B);
  return { facuti: p.filter((x) => x.facut).length, total: p.length, ascunsa: !!one('SELECT ascunsa FROM gr_pornire WHERE org_id = ?', g.id)?.ascunsa };
}
const ascunde = (g, da) => run('INSERT INTO gr_pornire (org_id, ascunsa) VALUES (?, ?) ON CONFLICT (org_id) DO UPDATE SET ascunsa = excluded.ascunsa', g.id, da ? 1 : 0);
const biletTiparit = (grupaId) => run("INSERT INTO gr_bilete_tiparite (grupa_id) VALUES (?) ON CONFLICT (grupa_id) DO UPDATE SET la = datetime('now')", grupaId);
/** Familia a deschis pagina: data, cel mult o dată pe oră. */
const vazut = (copilId) => run("UPDATE gr_copii SET vazut_la = datetime('now') WHERE id = ? AND (vazut_la IS NULL OR vazut_la < datetime('now', '-1 hour'))", copilId);

module.exports = { ETICHETA, COLOANE, doarStat, veziTabel, zileLuna, tabel, grupeleOrg, grupaOrg, bifeaza, masaGrupa, csv, datele, salveazaDatele, pasi, pornire, rezumatPornire, pasiAS, ascunde, biletTiparit, vazut };
