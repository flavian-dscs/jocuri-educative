'use strict';
// 📊 Rapoarte pentru contabilitate: din ce are deja platforma, pe luni și pe proiect (de ex. PRIMII).
//   - pe luni (o lună sau un interval): ALOP pe faze (propuneri, angajamente aprobate, lichidări, ordonanțări aprobate,
//     plăți), totalurile pe sursă și articol bugetar (cu indicatorii din CAB), loturile de plăți (OPME), orele plătite cu
//     ora (PCO), pontajul pe persoane și variabilele EduSAL ale lunii;
//   - pe proiect: cheltuielile legate de proiect în ALOP (angajat, ordonanțat, plătit), pe articole și pe luni, pontajul
//     personalului de proiect și documentele proiectului pe categorii.
// Nu calculăm nimic nou (nici salarii, nici sume): adunăm doar ce e trecut în platformă. Raportul e un tabel de lucru,
// nu înlocuiește raportările oficiale (Forexebug, EduSAL). Drepturile sunt exact cele ale paginilor de unde vin datele.
const express = require('express');
const { one, all } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole, isOrgAdmin, ePersonal } = require('../auth');
const { SURSE, STARI, PROIECTE, lei } = require('./alop'); // creează tabelele ALOP (și coloana „proiect”)
require('./cab'); // coloanele CAB pe dosare
const { codLot } = require('./opme'); // tabelele plăților
require('./edusal'); // tabelele salariilor
require('./pco'); // tabelele plății cu ora
const { vedeTot: vedePontajul, stareSemnatura, textSemnatura } = require('./pontaj');
const { ROLURI: ROLURI_PRIMII, CATEGORII } = require('./primii');

const NOTA = 'Raport intern de lucru; nu înlocuiește raportările oficiale (Forexebug, EduSAL).';
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const MAX_LUNI = 24;
const FAZE = [
  ['propunere', 'Propuneri de angajare'],
  ['aprobare_angajament', 'Angajamente aprobate'],
  ['lichidare', 'Lichidări (bun de plată)'],
  ['aprobare_ordonantare', 'Ordonanțări aprobate'],
  ['plata', 'Plăți'],
];
const STARI_LOT = { pregatit: 'Pregătit', trimis: 'Trimis în Forexebug', platit: 'Plătit' };
const STARI_PCO = { deschisa: 'Deschisă', trimisa: 'Trimisă', aprobata: 'Aprobată' };
const STARI_SAL = { deschisa: 'În lucru', trimisa: 'Trimisă contabilității', preluata: 'Preluată în EduSAL' };
const ROL_TEXT = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
const IN_LUCRU = ['propunere', 'viza_angajament'];
const ANGAJATE = ['angajat', 'lichidat', 'ordonantare', 'viza_ordonantare', 'ordonantat', 'platit'];

const azi = () => new Date().toISOString().slice(0, 10);
const eLuna = (l) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || ''));
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const ore = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
function listaLuni(deLa, panaLa) {
  const out = [];
  let [a, m] = deLa.split('-').map(Number);
  for (let l = deLa; l <= panaLa; l = `${a}-${String(m).padStart(2, '0')}`) {
    out.push(l);
    if (++m > 12) (m = 1), a++;
  }
  return out;
}
/** Perioada din cerere: o lună (`luna`) sau un interval (`de_la`, `pana_la`); implicit, luna aceasta. */
function perioada(q, implicitDeLa) {
  const acum = azi().slice(0, 7);
  const panaLa = eLuna(q.pana_la) ? String(q.pana_la) : eLuna(q.luna) ? String(q.luna) : acum;
  const deLa = eLuna(q.de_la) ? String(q.de_la) : eLuna(q.luna) ? String(q.luna) : implicitDeLa || panaLa;
  if (deLa > panaLa) throw new HttpError(400, 'Luna de început trebuie să fie înaintea celei de sfârșit.');
  // limita se verifică înainte de a face lista lunilor (un interval de 9.000 de ani ar ține serverul ocupat)
  const nr = (l) => Number(l.slice(0, 4)) * 12 + Number(l.slice(5, 7));
  if (nr(panaLa) - nr(deLa) + 1 > MAX_LUNI) throw new HttpError(400, `Alegeți cel mult ${MAX_LUNI} de luni deodată.`);
  const luni = listaLuni(deLa, panaLa);
  return { de_la: deLa, pana_la: panaLa, luni };
}

// ---------- drepturile (aceleași ca pe paginile de unde vin datele) ----------
const ACCES_CONTAB = ['superadmin', 'director', 'secretariat', 'contabilitate'];
const vedeContab = (user, orgId) => ACCES_CONTAB.includes(orgRole(user, orgId));
function cereLuni(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!vedeContab(req.user, orgId)) throw new HttpError(403, 'Rapoartele pe luni le văd directorul, contabilitatea și secretariatul.');
}
/** Pe proiect: cheltuielile ca în ALOP, pontajul ca în ⏱️ Pontaj (și conducerea proiectului), documentele ca în 📁 Documente. */
function drepturiProiect(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  const cheltuieli = vedeContab(req.user, orgId);
  const pontaj = vedePontajul(req.user, orgId);
  if (!cheltuieli && !pontaj) throw new HttpError(403, 'Raportul proiectului îl văd directorul, contabilitatea, secretariatul și conducerea proiectului (coordonatorul, responsabilul financiar).');
  const inEchipa = !!one('SELECT 1 AS x FROM primii_echipa WHERE org_id = ? AND user_id = ?', orgId, req.user.id);
  return { cheltuieli, pontaj, documente: isOrgAdmin(req.user, orgId) || inEchipa || ePersonal(req.user, orgId) };
}

/** Numele unei persoane din PCO / EduSAL („u:12” e un cont, „e:3” un cadru didactic asociat), și dacă a plecat. */
function numePersoana(orgId, cheie) {
  const [tip, id] = String(cheie).split(':');
  if (tip === 'u') {
    const r = one('SELECT u.name, m.role FROM users u LEFT JOIN org_members m ON m.user_id = u.id AND m.org_id = ? WHERE u.id = ?', orgId, Number(id));
    return { nume: r?.name || '(persoană plecată)', functie: ROL_TEXT[r?.role] || '' };
  }
  const e = one('SELECT nume, functie FROM pco_externi WHERE id = ? AND org_id = ?', Number(id), orgId);
  return { nume: e?.nume || '(persoană plecată)', functie: e?.functie || 'Cadru didactic asociat' };
}

/** Pașii ALOP din perioadă (ultimul pas de fiecare fel al fiecărui dosar), fără dosarele anulate. */
function pasiAlop(orgId, deLa, panaLa, proiect = null) {
  return all(
    `SELECT d.*, x.pas, substr(x.la, 1, 7) AS luna FROM (
        SELECT dosar_id, pas, MAX(created_at) AS la FROM alop_pasi WHERE pas IN (${FAZE.map(() => '?').join(', ')}) GROUP BY dosar_id, pas
      ) x JOIN alop_dosare d ON d.id = x.dosar_id
      WHERE d.org_id = ? AND d.stare <> 'anulat' AND substr(x.la, 1, 7) BETWEEN ? AND ? ${proiect ? 'AND d.proiect = ?' : ''}`,
    ...FAZE.map((f) => f[0]), orgId, deLa, panaLa, ...(proiect ? [proiect] : []),
  );
}
/** Suma unui pas: angajamentul la propunere și la aprobare, apoi suma lichidată. */
const sumaPas = (r) => (['propunere', 'aprobare_angajament'].includes(r.pas) ? r.suma : r.lichidat ?? r.suma);

function raportLuni(orgId, p) {
  const gol = () => Object.fromEntries(FAZE.map(([k]) => [k, { n: 0, suma: 0 }]));
  const peLuni = new Map(p.luni.map((l) => [l, { luna: l, luna_text: numeLuna(l), ...gol() }]));
  const total = gol();
  const peArt = new Map();
  for (const r of pasiAlop(orgId, p.de_la, p.pana_la)) {
    const s = sumaPas(r);
    for (const t of [peLuni.get(r.luna)[r.pas], total[r.pas]]) (t.n += 1), (t.suma += s);
    const k = `${r.sursa}|${r.articol}`;
    if (!peArt.has(k)) peArt.set(k, { sursa: r.sursa, sursa_text: SURSE[r.sursa] || r.sursa, articol: r.articol, indicatori: new Set(), angajat: 0, ordonantat: 0, platit: 0, fara_cod: 0 });
    const a = peArt.get(k);
    if (r.pas === 'aprobare_angajament') {
      a.angajat += s;
      if (!r.cab_cod) a.fara_cod += 1;
    }
    if (r.pas === 'aprobare_ordonantare') a.ordonantat += s;
    if (r.pas === 'plata') a.platit += s;
    if (r.cab_indicator && ['aprobare_angajament', 'aprobare_ordonantare', 'plata'].includes(r.pas)) a.indicatori.add(r.cab_indicator);
  }
  const peArticole = [...peArt.values()]
    .filter((a) => a.angajat || a.ordonantat || a.platit)
    .map((a) => ({ ...a, indicatori: [...a.indicatori].sort() }))
    .sort((x, y) => x.sursa.localeCompare(y.sursa) || x.articol.localeCompare(y.articol));
  const anulate = one(
    "SELECT COUNT(DISTINCT p.dosar_id) AS n FROM alop_pasi p JOIN alop_dosare d ON d.id = p.dosar_id WHERE d.org_id = ? AND p.pas = 'anulare' AND substr(p.created_at, 1, 7) BETWEEN ? AND ?",
    orgId, p.de_la, p.pana_la,
  ).n;

  const loturi = all(
    `SELECT l.*, COUNT(z.pozitie) AS plati, COALESCE(SUM(z.suma), 0) AS total FROM opme_loturi l LEFT JOIN opme_pozitii z ON z.lot_id = l.id
      WHERE l.org_id = ? AND l.stare <> 'anulat' AND substr(l.data_plata, 1, 7) BETWEEN ? AND ? GROUP BY l.id ORDER BY l.data_plata, l.nr`,
    orgId, p.de_la, p.pana_la,
  ).map((l) => ({ id: l.id, cod: codLot(l), data_plata: l.data_plata, sursa_text: SURSE[l.sursa] || l.sursa, stare: l.stare, stare_text: STARI_LOT[l.stare] || l.stare, referinta: l.referinta, plati: l.plati, total: l.total }));

  const pco = all(
    `SELECT o.persoana, substr(o.zi, 1, 7) AS luna, SUM(o.ore) AS ore, COALESCE(MAX(l.stare), 'deschisa') AS stare FROM pco_ore o
       LEFT JOIN pco_luni l ON l.org_id = o.org_id AND l.persoana = o.persoana AND l.luna = substr(o.zi, 1, 7)
      WHERE o.org_id = ? AND substr(o.zi, 1, 7) BETWEEN ? AND ? GROUP BY o.persoana, luna`,
    orgId, p.de_la, p.pana_la,
  ).map((r) => ({ ...r, ...numePersoana(orgId, r.persoana), luna_text: numeLuna(r.luna), stare_text: STARI_PCO[r.stare] || r.stare }))
    .sort((a, b) => a.nume.localeCompare(b.nume, 'ro') || a.luna.localeCompare(b.luna));

  const pontaj = all(
    `SELECT p.user_id, u.name AS nume, m.role, substr(p.zi, 1, 7) AS luna, SUM(p.ore) AS ore, COUNT(DISTINCT p.zi) AS zile FROM pontaj p
       JOIN users u ON u.id = p.user_id LEFT JOIN org_members m ON m.org_id = p.org_id AND m.user_id = p.user_id
      WHERE p.org_id = ? AND substr(p.zi, 1, 7) BETWEEN ? AND ? GROUP BY p.user_id, luna ORDER BY u.name, luna`,
    orgId, p.de_la, p.pana_la,
  ).map((r) => {
    const semnatura = stareSemnatura(orgId, r.user_id, r.luna);
    return { ...r, rol_text: ROL_TEXT[r.role] || '', luna_text: numeLuna(r.luna), semnatura: semnatura.stare, semnatura_text: textSemnatura(semnatura) };
  });

  const salarii = p.luni.map((l) => {
    const st = one('SELECT stare FROM sal_luni WHERE org_id = ? AND luna = ?', orgId, l)?.stare || 'deschisa';
    const vari = all('SELECT tip, COUNT(*) AS n, SUM(zile) AS zile FROM sal_variabile WHERE org_id = ? AND luna = ? GROUP BY tip', orgId, l);
    const v = (t) => vari.find((x) => x.tip === t) || { n: 0, zile: 0 };
    const stat = one('SELECT COUNT(*) AS persoane, COALESCE(SUM(brut), 0) AS brut, COALESCE(SUM(net), 0) AS net FROM sal_stat WHERE org_id = ? AND luna = ?', orgId, l);
    return {
      luna: l,
      luna_text: numeLuna(l),
      stare: st,
      stare_text: STARI_SAL[st],
      variabile: vari.reduce((t, x) => t + x.n, 0),
      zile_co: v('co').zile || 0,
      zile_cm: v('cm').zile || 0,
      zile_cfp: v('cfp').zile || 0,
      zile_absente: v('absenta').zile || 0,
      alte: ['spor', 'incadrare', 'alta'].reduce((t, k) => t + v(k).n, 0),
      stat: stat.persoane ? stat : null,
      ore_pco_aprobate: pco.filter((r) => r.luna === l && r.stare === 'aprobata').reduce((t, r) => t + r.ore, 0),
    };
  });

  return {
    faze: FAZE.map(([k, text]) => ({ cheie: k, text })),
    alop: { pe_luni: [...peLuni.values()], total, anulate },
    pe_articole: peArticole,
    loturi,
    pco,
    pco_total: { aprobate: pco.filter((r) => r.stare === 'aprobata').reduce((t, r) => t + r.ore, 0), neaprobate: pco.filter((r) => r.stare !== 'aprobata').reduce((t, r) => t + r.ore, 0) },
    pontaj,
    pontaj_total: pontaj.reduce((t, r) => t + r.ore, 0),
    salarii,
  };
}

function raportProiect(orgId, proiect, p, drepturi) {
  const out = { proiect, proiect_text: PROIECTE[proiect], drepturi, cheltuieli: null, pontaj: null, documente: null };
  if (drepturi.cheltuieli) {
    const plata = (id) => one("SELECT MAX(created_at) AS la FROM alop_pasi WHERE dosar_id = ? AND pas = 'plata'", id)?.la || null;
    const dosare = all("SELECT * FROM alop_dosare WHERE org_id = ? AND proiect = ? AND stare <> 'anulat' ORDER BY an, nr", orgId, proiect).map((d) => ({
      id: d.id, cod: `${d.an}/${String(d.nr).padStart(4, '0')}`, obiect: d.obiect, beneficiar: d.beneficiar, sursa_text: SURSE[d.sursa] || d.sursa, articol: d.articol,
      suma: d.suma, lichidat: d.lichidat, stare: d.stare, stare_text: STARI[d.stare], cab_cod: d.cab_cod, cab_indicator: d.cab_indicator, platit_la: d.stare === 'platit' ? plata(d.id) : null,
    }));
    // ca la execuția pe articole din ALOP: angajat (după aprobare), ordonanțat și plătit (suma lichidată)
    const total = { in_curs: 0, angajat: 0, ordonantat: 0, platit: 0 };
    const peArt = new Map();
    for (const d of dosare) {
      if (IN_LUCRU.includes(d.stare)) total.in_curs += d.suma;
      if (!ANGAJATE.includes(d.stare)) continue;
      const k = `${d.sursa_text}|${d.articol}`;
      if (!peArt.has(k)) peArt.set(k, { sursa_text: d.sursa_text, articol: d.articol, angajat: 0, ordonantat: 0, platit: 0 });
      const a = peArt.get(k);
      const lich = d.lichidat ?? d.suma;
      for (const t of [a, total]) {
        t.angajat += d.suma;
        if (['ordonantat', 'platit'].includes(d.stare)) t.ordonantat += lich;
        if (d.stare === 'platit') t.platit += lich;
      }
    }
    const peLuni = new Map(p.luni.map((l) => [l, { luna: l, luna_text: numeLuna(l), angajat: 0, platit: 0 }]));
    for (const r of pasiAlop(orgId, p.de_la, p.pana_la, proiect)) {
      if (r.pas === 'aprobare_angajament') peLuni.get(r.luna).angajat += r.suma;
      if (r.pas === 'plata') peLuni.get(r.luna).platit += r.lichidat ?? r.suma;
    }
    out.cheltuieli = { dosare, total, pe_articole: [...peArt.values()].sort((a, b) => a.articol.localeCompare(b.articol)), pe_luni: [...peLuni.values()] };
  }
  if (drepturi.pontaj && proiect === 'primii') {
    // personalul de proiect: echipa PRIMII și conturile de personal de proiect
    const oameni = new Map();
    for (const r of all("SELECT u.id, u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND m.role = 'proiect'", orgId))
      oameni.set(r.id, { id: r.id, nume: r.name, roluri: ['Personal de proiect'] });
    for (const r of all('SELECT e.user_id, e.rol, u.name FROM primii_echipa e JOIN users u ON u.id = e.user_id WHERE e.org_id = ? ORDER BY e.rol', orgId)) {
      if (!oameni.has(r.user_id)) oameni.set(r.user_id, { id: r.user_id, nume: r.name, roluri: [] });
      oameni.get(r.user_id).roluri.push(ROLURI_PRIMII[r.rol] || r.rol);
    }
    const ids = [...oameni.keys()];
    const randuri = ids.length
      ? all(
          `SELECT user_id, substr(zi, 1, 7) AS luna, SUM(ore) AS ore, COUNT(DISTINCT zi) AS zile FROM pontaj
            WHERE org_id = ? AND substr(zi, 1, 7) BETWEEN ? AND ? AND user_id IN (${ids.map(() => '?').join(', ')}) GROUP BY user_id, luna`,
          orgId, p.de_la, p.pana_la, ...ids,
        )
      : [];
    const persoane = [...oameni.values()]
      .map((o) => {
        const luni = p.luni.map((l) => randuri.find((r) => r.user_id === o.id && r.luna === l) || { luna: l, ore: 0, zile: 0 }).map((r) => ({ luna: r.luna, ore: r.ore, zile: r.zile }));
        return { ...o, luni, ore: luni.reduce((t, r) => t + r.ore, 0) };
      })
      .sort((a, b) => a.nume.localeCompare(b.nume, 'ro'));
    out.pontaj = { persoane, total: persoane.reduce((t, x) => t + x.ore, 0), luni: p.luni.map((l) => ({ luna: l, luna_text: numeLuna(l) })) };
  }
  if (drepturi.documente && proiect === 'primii') {
    const docs = all('SELECT d.categorie, d.titlu, d.nume, d.created_at, u.name AS de_la FROM primii_documente d LEFT JOIN users u ON u.id = d.created_by WHERE d.org_id = ? AND d.sters_la IS NULL ORDER BY d.created_at', orgId);
    out.documente = {
      total: docs.length,
      categorii: Object.entries(CATEGORII)
        .map(([k, text]) => ({ categorie: k, text, documente: docs.filter((d) => d.categorie === k).map((d) => ({ titlu: d.titlu, nume: d.nume, data: d.created_at.slice(0, 10), de_la: d.de_la || '' })) }))
        .filter((c) => c.documente.length),
    };
  }
  return out;
}

const router = express.Router();
router.use(requireUser);

const scoala = (orgId) => one('SELECT name, cui, city FROM organizations WHERE id = ?', orgId);
const proiectCerut = (q) => {
  const pr = String(q.proiect || 'primii');
  if (!PROIECTE[pr]) throw new HttpError(400, 'Proiect necunoscut.');
  return pr;
};
// la proiect, implicit de la începutul anului
const inceputAn = () => `${azi().slice(0, 4)}-01`;

/** Ce rapoarte vede contul meu (ca pagina să arate doar ce se poate). */
router.get('/orgs/:orgId/rapoarte', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const luni = vedeContab(req.user, orgId);
  const proiect = luni || vedePontajul(req.user, orgId);
  if (!proiect) throw new HttpError(403, 'Rapoartele le văd directorul, contabilitatea, secretariatul și conducerea proiectului.');
  res.json({ luni, proiect, proiecte: PROIECTE, azi: azi(), nota: NOTA, max_luni: MAX_LUNI });
});

router.get('/orgs/:orgId/rapoarte/luni', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereLuni(req, orgId);
  const p = perioada(req.query);
  res.json({ ...p, nota: NOTA, scoala: scoala(orgId), ...raportLuni(orgId, p) });
});

router.get('/orgs/:orgId/rapoarte/proiect', (req, res) => {
  const orgId = Number(req.params.orgId);
  const drepturi = drepturiProiect(req, orgId);
  const p = perioada(req.query, inceputAn());
  res.json({ ...p, nota: NOTA, scoala: scoala(orgId), proiecte: PROIECTE, ...raportProiect(orgId, proiectCerut(req.query), p, drepturi) });
});

function trimiteCsv(res, nume, randuri) {
  const { csv } = require('../csv');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${nume}"`);
  res.send(csv(randuri));
}
const textPerioada = (p) => (p.de_la === p.pana_la ? numeLuna(p.de_la) : `${numeLuna(p.de_la)} – ${numeLuna(p.pana_la)}`);

router.get('/orgs/:orgId/rapoarte/luni.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereLuni(req, orgId);
  const p = perioada(req.query);
  const r = raportLuni(orgId, p);
  const fz = (o) => FAZE.flatMap(([k]) => [o[k].n, lei(o[k].suma)]);
  trimiteCsv(res, `raport-luni-${p.de_la}_${p.pana_la}.csv`, [
    [`Raport pe luni · ${scoala(orgId)?.name || ''} · ${textPerioada(p)}`],
    [NOTA],
    [],
    ['ALOP pe faze'],
    ['Luna', ...FAZE.flatMap(([, t]) => [`${t} (nr.)`, `${t} (lei)`])],
    ...r.alop.pe_luni.map((l) => [l.luna_text, ...fz(l)]),
    ['Total', ...fz(r.alop.total)],
    [`Dosare anulate în perioadă: ${r.alop.anulate}`],
    [],
    ['Pe surse și articole bugetare (în perioadă)'],
    ['Sursa', 'Articolul', 'Indicatorul din CAB', 'Angajat (lei)', 'Ordonanțat (lei)', 'Plătit (lei)', 'Angajamente fără cod CAB'],
    ...r.pe_articole.map((a) => [a.sursa_text, a.articol, a.indicatori.join(', '), lei(a.angajat), lei(a.ordonantat), lei(a.platit), a.fara_cod]),
    [],
    ['Loturi de plăți (OPME)'],
    ['Lotul', 'Data plății', 'Sursa', 'Starea', 'Plăți', 'Total (lei)', 'Nr. OPME / recipisa'],
    ...r.loturi.map((l) => [l.cod, l.data_plata, l.sursa_text, l.stare_text, l.plati, lei(l.total), l.referinta]),
    [],
    ['Plata cu ora (PCO)'],
    ['Persoana', 'Funcția', 'Luna', 'Ore', 'Starea lunii'],
    ...r.pco.map((x) => [x.nume, x.functie, x.luna_text, ore(x.ore), x.stare_text]),
    ['Total ore aprobate', '', '', ore(r.pco_total.aprobate)],
    ['Total ore neaprobate încă', '', '', ore(r.pco_total.neaprobate)],
    [],
    ['Pontaj'],
    ['Persoana', 'Rolul', 'Luna', 'Ore', 'Zile', 'Semnătura directorului'],
    ...r.pontaj.map((x) => [x.nume, x.rol_text, x.luna_text, ore(x.ore), x.zile, x.semnatura_text]),
    ['Total', '', '', ore(r.pontaj_total)],
    [],
    ['Salarii (EduSAL): variabilele lunii și statul primit (sumele sunt cele din stat, nu calculate de platformă)'],
    ['Luna', 'Starea', 'Variabile', 'Zile CO', 'Zile CM', 'Zile CFP', 'Zile absențe', 'Alte modificări', 'Ore PCO aprobate', 'Statul: persoane', 'Statul: brut (lei)', 'Statul: net (lei)'],
    ...r.salarii.map((s) => [s.luna_text, s.stare_text, s.variabile, s.zile_co, s.zile_cm, s.zile_cfp, s.zile_absente, s.alte, ore(s.ore_pco_aprobate), s.stat?.persoane ?? '', s.stat ? lei(s.stat.brut) : '', s.stat ? lei(s.stat.net) : '']),
  ]);
});

router.get('/orgs/:orgId/rapoarte/proiect.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  const drepturi = drepturiProiect(req, orgId);
  const p = perioada(req.query, inceputAn());
  const r = raportProiect(orgId, proiectCerut(req.query), p, drepturi);
  const rows = [[`Raport pe proiect: ${r.proiect_text} · ${scoala(orgId)?.name || ''} · ${textPerioada(p)}`], [NOTA], []];
  if (r.cheltuieli) {
    const c = r.cheltuieli;
    rows.push(
      ['Cheltuielile proiectului în ALOP (toate, de la început)'],
      ['Dosarul', 'Obiectul', 'Beneficiarul', 'Sursa', 'Articolul', 'Suma angajată (lei)', 'Suma lichidată (lei)', 'Starea', 'Codul CAB', 'Indicatorul CAB', 'Plătit la'],
      ...c.dosare.map((d) => [d.cod, d.obiect, d.beneficiar, d.sursa_text, d.articol, lei(d.suma), d.lichidat != null ? lei(d.lichidat) : '', d.stare_text, d.cab_cod, d.cab_indicator, d.platit_la ? d.platit_la.slice(0, 10) : '']),
      [],
      ['Total', 'În curs de angajare (lei)', 'Angajat (lei)', 'Ordonanțat (lei)', 'Plătit (lei)', 'Rămas de plătit (lei)'],
      ['', lei(c.total.in_curs), lei(c.total.angajat), lei(c.total.ordonantat), lei(c.total.platit), lei(c.total.angajat - c.total.platit)],
      [],
      ['Pe articole'],
      ['Sursa', 'Articolul', 'Angajat (lei)', 'Ordonanțat (lei)', 'Plătit (lei)'],
      ...c.pe_articole.map((a) => [a.sursa_text, a.articol, lei(a.angajat), lei(a.ordonantat), lei(a.platit)]),
      [],
      ['Pe luni (în perioada aleasă)'],
      ['Luna', 'Angajamente aprobate (lei)', 'Plăți (lei)'],
      ...c.pe_luni.map((l) => [l.luna_text, lei(l.angajat), lei(l.platit)]),
      [],
    );
  }
  if (r.pontaj) {
    rows.push(
      ['Pontajul personalului de proiect (ore)'],
      ['Persoana', 'Rolul în proiect', ...r.pontaj.luni.map((l) => l.luna_text), 'Total'],
      ...r.pontaj.persoane.map((x) => [x.nume, x.roluri.join(', '), ...x.luni.map((l) => ore(l.ore)), ore(x.ore)]),
      ['Total', '', ...r.pontaj.luni.map((l) => ore(r.pontaj.persoane.reduce((t, x) => t + (x.luni.find((y) => y.luna === l.luna)?.ore || 0), 0))), ore(r.pontaj.total)],
      [],
    );
  }
  if (r.documente) {
    rows.push(
      ['Documentele proiectului, pe categorii'],
      ['Categoria', 'Titlul', 'Fișierul', 'Încărcat la', 'De'],
      ...r.documente.categorii.flatMap((c) => c.documente.map((d) => [c.text, d.titlu, d.nume, d.data, d.de_la])),
    );
  }
  trimiteCsv(res, `raport-proiect-${r.proiect}-${p.de_la}_${p.pana_la}.csv`, rows);
});

module.exports = { router, NOTA, listaLuni };
