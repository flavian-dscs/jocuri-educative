'use strict';
// 📈 Raportul lunar pentru familie (after-school, A7 din docs/analiza-piata/after-school.md).
// La sfârșitul lunii, animatorul are la fiecare copil o ciornă scrisă din date, în cuvinte, fără note și fără comparații
// cu alți copii: câte zile a venit, temele (câte gata, pe jumătate, rămase pentru acasă și cu cât ajutor), activitățile de
// după teme din zilele în care a fost (din „🌙 Raportul de seară”), opționalele la care e înscris, de câte ori a jucat grupa
// jocul de după teme și ce a observat animatorul în rapoartele de seară. Ciorna e făcută de program după reguli, fără AI.
// Animatorul o citește, o schimbă, adaugă o notă și apasă „📤 Trimite” (la un copil) sau „📤 Trimite tuturor”: nimic nu pleacă
// singur. Familia îl vede pe pagina ei și apasă „✓ Am citit”. Scriu și trimit animatorii grupei și administratorul.
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const A = require('./after-school');
const S = require('./gradinita-seara'); // bifele raportului de seară și cine îl scrie

db.exec(`
CREATE TABLE IF NOT EXISTS as_raport_luna (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id      INTEGER REFERENCES gr_grupe(id) ON DELETE SET NULL,
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  luna          TEXT NOT NULL,
  text          TEXT NOT NULL DEFAULT '',
  nota          TEXT NOT NULL DEFAULT '',
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  trimis_la     TEXT,
  trimis_text   TEXT,
  trimis_nota   TEXT,
  citit_la      TEXT,
  UNIQUE (copil_id, luna)
);
CREATE TABLE IF NOT EXISTS as_joc_runde (
  grupa_id INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  zi       TEXT NOT NULL,
  runde    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (grupa_id, zi)
);
`);

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const LUNI_INAPOI = 12;
const MAX_TEXT = 3000;
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const lunaPlus = (l, n) => { const [a, m] = l.split('-').map(Number); return new Date(Date.UTC(a, m - 1 + n, 15)).toISOString().slice(0, 7); };
function lunaValida(l) {
  const azi = G.azi().slice(0, 7);
  const x = /^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || '')) ? l : implicit();
  if (x > azi) throw new HttpError(400, 'Raportul lunar se scrie pentru luna aceasta sau pentru cele dinainte.');
  if (x < lunaPlus(azi, -LUNI_INAPOI)) throw new HttpError(400, `Raportul lunar se poate scrie cel mult ${LUNI_INAPOI} luni în urmă.`);
  return x;
}
/** Luna implicită: din ziua 25, luna aceasta; până atunci, luna trecută (raportul se scrie la sfârșitul lunii). */
function implicit() {
  const azi = G.azi();
  return Number(azi.slice(8, 10)) >= 25 ? azi.slice(0, 7) : lunaPlus(azi.slice(0, 7), -1);
}

// ---------------------------------------------------------------- 🎲 rundele jocului de după teme (doar câte, pe grupă și zi)
function rundaJoc(gr) {
  run('INSERT INTO as_joc_runde (grupa_id, zi, runde) VALUES (?, ?, 1) ON CONFLICT (grupa_id, zi) DO UPDATE SET runde = runde + 1', gr.id, G.azi());
  return { ok: true };
}

// ---------------------------------------------------------------- ciorna, din date
// numerele în română: „o zi”, „5 zile”, „20 de zile”
const de = (n) => (n % 100 === 0 && n > 0) || n % 100 >= 20;
const cate = (n, unu, multe) => (n === 1 ? unu : `${n} ${de(n) ? 'de ' : ''}${multe}`);
const ori = (n) => (n === 1 ? 'o dată' : `de ${n} ${de(n) ? 'de ' : ''}ori`);
const enumera = (l) => (l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} și ${l[l.length - 1]}`);

/** Datele lunii pentru un copil (doar ale lui și ale grupei lui, din zilele în care a fost). */
function date(c, luna) {
  const lk = `${luna}-%`;
  const prezenta = all('SELECT zi, prezent FROM gr_prezenta WHERE copil_id = ? AND zi LIKE ? ORDER BY zi', c.id, lk);
  const zile = prezenta.filter((p) => p.prezent).map((p) => p.zi);
  const teme = all("SELECT materie, stare, ajutor FROM as_teme WHERE copil_id = ? AND zi LIKE ? AND materie != 'toate'", c.id, lk);
  const faraTeme = one("SELECT COUNT(*) AS n FROM as_teme WHERE copil_id = ? AND zi LIKE ? AND materie = 'toate'", c.id, lk).n;
  const inZile = (sql, ...p) => (zile.length && c.grupa_id ? all(`${sql} AND zi IN (${zile.map(() => '?').join(',')})`, ...p, ...zile) : []);
  const activitati = [...new Set(inZile('SELECT tema FROM gr_seara_grupa WHERE grupa_id = ?', c.grupa_id).map((x) => String(x.tema || '').trim()).filter(Boolean))];
  const runde = inZile('SELECT runde FROM as_joc_runde WHERE grupa_id = ?', c.grupa_id).reduce((n, x) => n + x.runde, 0);
  const bife = new Map();
  for (const r of all('SELECT bife FROM gr_seara WHERE copil_id = ? AND zi LIKE ? AND trimis_la IS NOT NULL', c.id, lk)) {
    let l = [];
    try { l = JSON.parse(r.bife || '[]'); } catch { /* bife stricate: le sărim */ }
    for (const k of l) if (S.BIFE_AS[k]?.bun) bife.set(k, (bife.get(k) || 0) + 1);
  }
  let cluburi = [];
  try { cluburi = all('SELECT k.nume FROM as_club_copil x JOIN as_cluburi k ON k.id = x.club_id WHERE x.copil_id = ? AND k.activ = 1 ORDER BY k.nume', c.id).map((x) => x.nume); } catch { /* fără opționale */ }
  return { zile: zile.length, absente: prezenta.length - zile.length, teme, faraTeme, activitati, runde, bife, cluburi };
}

/** Ciorna raportului: câteva paragrafe scurte, către părinți, cu „dumneavoastră”, fără note și fără comparații. */
function ciorna(c, luna, d = date(c, luna)) {
  const p = [];
  const ln = LUNI[Number(luna.slice(5, 7)) - 1];
  if (!d.zile) return `În ${ln}, ${c.prenume} nu a fost la after-school.`;
  p.push(`În ${ln}, ${c.prenume} a fost la after-school ${cate(d.zile, 'o zi', 'zile')}.`);
  if (d.teme.length) {
    const n = (k, v) => d.teme.filter((t) => t[k] === v).length;
    const pe = new Map();
    for (const t of d.teme) pe.set(t.materie, (pe.get(t.materie) || 0) + 1);
    const top = [...pe.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).filter(([m]) => m !== 'alta').map(([m]) => A.numeMaterie(m, c.clasa));
    const cu = (x, unu, multe) => (x === 1 ? unu : `${x} ${multe}`); // „27 au fost gata” (fără „de”: substantivul e subînțeles)
    const stari = [n('stare', 'gata') && `${cu(n('stare', 'gata'), 'una a fost gata', 'au fost gata')} aici`, n('stare', 'partial') && `${cu(n('stare', 'partial'), 'una a rămas', 'au rămas')} pe jumătate`, n('stare', 'acasa') && `${cu(n('stare', 'acasa'), 'una a rămas', 'au rămas')} pentru acasă`].filter(Boolean);
    let t = `La teme a lucrat aici la ${cate(d.teme.length, 'o temă', 'teme')}${top.length ? ` (cele mai multe la ${enumera(top)})` : ''}`;
    t += d.teme.length === 1 ? '.' : `: ${enumera(stari)}.`;
    const singur = n('ajutor', '');
    const putin = n('ajutor', 'putin');
    const mult = n('ajutor', 'mult');
    const una = (x) => (x === 1 ? 'una' : x);
    const aj = [singur && `${singur === d.teme.length ? 'La toate' : `La ${una(singur)}`} a lucrat fără ajutor`, putin && `la ${una(putin)} a avut nevoie de puțin ajutor`, mult && `la ${una(mult)} de mai mult ajutor`].filter(Boolean);
    if (aj.length) t += ` ${aj.join(', ').replace(/^./, (x) => x.toUpperCase())}.`;
    if (d.faraTeme) t += ` ${d.faraTeme === 1 ? 'Într-o zi' : `În ${cate(d.faraTeme, '', 'zile')}`} nu a avut teme.`;
    p.push(t);
  } else if (d.faraTeme) p.push(`${d.faraTeme === 1 ? 'Într-o zi' : `În ${cate(d.faraTeme, '', 'zile')}`} nu a avut teme de făcut.`);
  const dupa = [];
  if (d.activitati.length) dupa.push(`După teme a fost la activitățile grupei, printre care: ${enumera(d.activitati.slice(0, 5).map((x) => x.replace(/\.$/, '').replace(/^./, (y) => y.toLowerCase())))}.`);
  if (d.runde) dupa.push(`Grupa a jucat ${ori(d.runde)} jocul de după teme, cu întrebări pentru ${G.CLASE[c.clasa] || 'clasa fiecărui copil'}.`);
  if (d.cluburi.length) dupa.push(`${d.cluburi.length === 1 ? 'Opționalul lunii' : 'Opționalele lunii'}: ${enumera(d.cluburi)}.`);
  if (dupa.length) p.push(dupa.join(' '));
  const obs = [...d.bife.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${ori(n)} ${S.BIFE_AS[k].nume}`);
  if (obs.length) p.push(`Din rapoartele de seară: ${enumera(obs)}.`);
  p.push('Vă mulțumim că ne sunteți alături!');
  return p.join('\n\n');
}

// ---------------------------------------------------------------- lista grupei, salvarea, trimiterea
function stare(r) {
  if (!r || (!r.text && !r.trimis_la)) return 'ciorna';
  if (!r.trimis_la) return 'salvat';
  return r.trimis_text !== r.text || (r.trimis_nota || '') !== (r.nota || '') ? 'schimbat' : 'trimis';
}
function poate(user, g, gr) {
  if (!S.poateScrie(user, g, gr)) throw new HttpError(403, 'Raportul lunar îl scriu animatorii grupei și administratorul.');
}
function lista(user, g, gr, luna0) {
  const luna = lunaValida(luna0);
  const rap = new Map(all('SELECT * FROM as_raport_luna WHERE luna = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', luna, gr.id).map((r) => [r.copil_id, r]));
  const copii = G.copiiGrupei(gr.id).map((c) => {
    const d = date(c, luna);
    const r = rap.get(c.id);
    return {
      id: c.id, prenume: c.prenume, nume: c.nume, clasa_text: G.CLASE[c.clasa] || '', zile: d.zile,
      ciorna: ciorna(c, luna, d), text: r?.text || '', nota: r?.nota || '', stare: stare(r), trimis_la: r?.trimis_la || null, citit: !!r?.citit_la,
    };
  });
  return { luna, luna_text: numeLuna(luna), azi: G.azi(), implicit: implicit(), poate_scrie: S.poateScrie(user, g, gr), copii, de_trimis: copii.filter((c) => c.zile && ['ciorna', 'salvat', 'schimbat'].includes(c.stare)).length };
}
function salveaza(user, g, gr, cid, b) {
  poate(user, g, gr);
  const c = G.copilDinGrupa(gr, cid);
  const luna = lunaValida(b?.luna);
  const text = G.curat(b?.text, MAX_TEXT);
  if (!text) throw new HttpError(400, 'Raportul e gol: scrieți câteva rânduri sau apăsați „↺ Ciorna din date”.');
  const nota = G.curat(b?.nota, 600);
  run(`INSERT INTO as_raport_luna (org_id, grupa_id, copil_id, luna, text, nota, actualizat_de) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (copil_id, luna) DO UPDATE SET text = excluded.text, nota = excluded.nota, grupa_id = excluded.grupa_id, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`,
  g.id, gr.id, c.id, luna, text, nota, user.id);
  if (b.trimite) trimiteUnul(c, luna);
  return lista(user, g, gr, luna).copii.find((x) => x.id === c.id);
}
function trimiteUnul(c, luna) {
  const r = one('SELECT * FROM as_raport_luna WHERE copil_id = ? AND luna = ?', c.id, luna);
  run("UPDATE as_raport_luna SET trimis_la = datetime('now'), trimis_text = text, trimis_nota = nota, citit_la = NULL WHERE id = ?", r.id);
}
/** „📤 Trimite tuturor”: copiii care au venit în luna aceea și au raportul netrimis sau schimbat (ciorna, dacă n-a fost scris altfel). */
function trimiteTuturor(user, g, gr, b) {
  poate(user, g, gr);
  const l = lista(user, g, gr, b?.luna);
  let n = 0;
  for (const x of l.copii.filter((y) => y.zile && ['ciorna', 'salvat', 'schimbat'].includes(y.stare))) {
    if (x.stare === 'ciorna') run('INSERT INTO as_raport_luna (org_id, grupa_id, copil_id, luna, text, actualizat_de) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (copil_id, luna) DO UPDATE SET text = excluded.text', g.id, gr.id, x.id, l.luna, x.ciorna, user.id);
    trimiteUnul(x, l.luna);
    n += 1;
  }
  log(user.id, g.id, 'raport lunar trimis familiilor (after-school)', { grupa: gr.nume, luna: l.luna, n });
  return { ...lista(user, g, gr, l.luna), trimise: n };
}

/** Pe pagina familiei: rapoartele lunare trimise (cel mult 6), așa cum au fost trimise. */
function pentruParinte(c) {
  return all('SELECT id, luna, trimis_text, trimis_nota, trimis_la, citit_la FROM as_raport_luna WHERE copil_id = ? AND trimis_la IS NOT NULL ORDER BY luna DESC LIMIT 6', c.id)
    .map((r) => ({ id: r.id, luna: r.luna, luna_text: numeLuna(r.luna), text: r.trimis_text, nota: r.trimis_nota || '', trimis_la: r.trimis_la, citit: !!r.citit_la }));
}
function citit(c, id) {
  const r = one('SELECT id FROM as_raport_luna WHERE id = ? AND copil_id = ? AND trimis_la IS NOT NULL', Number(id), c.id);
  if (!r) throw new HttpError(404, 'Raportul nu există.');
  run("UPDATE as_raport_luna SET citit_la = COALESCE(citit_la, datetime('now')) WHERE id = ?", r.id);
  return pentruParinte(c);
}

module.exports = { lunaValida, implicit, rundaJoc, date, ciorna, lista, salveaza, trimiteTuturor, pentruParinte, citit, numeLuna };
