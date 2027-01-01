'use strict';
// 📣 De unde vin conturile noi (planul de marketing, ianuarie 2027). Fără Pixel, fără Analytics și fără cookie-uri de
// urmărire (politica de confidențialitate promite asta): pagina ține în sessionStorage codurile UTM din linkul pe care
// a venit omul (public/js/utm.js) și le trimite o singură dată, odată cu crearea contului, împreună cu răspunsul
// (opțional) la „De unde ați aflat de noi?”. Se salvează în contul părintelui (parents) sau al profesorului (users).
// Administratorul platformei vede doar numărări, pe surse și pe răspunsuri („📊 Statistici de utilizare”).
const { all, one, run } = require('./db');

/** Răspunsurile la „De unde ați aflat de noi?” (cheile se salvează; textele se arată). */
const AFLAT = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  google: 'Google (căutare)',
  invatatoare: 'De la o învățătoare / educatoare',
  parinte: 'De la alt părinte',
  scoala: 'De la școală / grădiniță',
  coleg: 'De la un coleg',
  inspectorat: 'De la inspectorat / casa corpului didactic',
  invitatie: 'Linkul de invitație al unui coleg',
  altul: 'Altceva',
};
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
const COLOANE = [...UTM, 'aflat_de_la', 'aflat_text'];

// un cod UTM: litere mici, cifre și . _ - + (restul se scoate), cel mult 60 de caractere
const codUtm = (v) => {
  const t = String(v ?? '').trim().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9._+-]/g, '').slice(0, 60);
  return t || null;
};
// textul scurt de la „Altceva”: fără caractere de control, cel mult 80
const textScurt = (v) => {
  const t = String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  return t || null;
};

/**
 * Din corpul cererii de creare a contului (`sursa: { utm_source, …, aflat, aflat_text }`) → coloanele curate.
 * Ce nu e recunoscut se ignoră (nu oprește niciodată crearea contului). `implicit`: răspunsul știut dinainte (invitația).
 */
function curata(sursa, { implicit = null } = {}) {
  const s = sursa && typeof sursa === 'object' ? sursa : {};
  const r = {};
  for (const k of UTM) r[k] = codUtm(s[k]);
  const aflat = Object.hasOwn(AFLAT, s.aflat) ? s.aflat : implicit;
  r.aflat_de_la = aflat || null;
  r.aflat_text = aflat === 'altul' ? textScurt(s.aflat_text) : null;
  return r;
}

const areCeva = (r) => COLOANE.some((c) => r[c]);

/** Salvează sursa în contul abia făcut (tabel: 'parents' sau 'users'). */
function salveaza(tabel, id, sursa, opt) {
  if (!['parents', 'users'].includes(tabel)) throw new Error('tabel necunoscut');
  const r = curata(sursa, opt);
  if (!areCeva(r)) return r;
  run(`UPDATE ${tabel} SET ${COLOANE.map((c) => `${c} = ?`).join(', ')} WHERE id = ?`, ...COLOANE.map((c) => r[c]), id);
  return r;
}

/**
 * Contul de familie făcut cu Google: pagina trimite sursa imediat după întoarcere. Se primește doar dacă contul are
 * cel mult o oră și nu are deja o sursă (altfel nu se schimbă nimic).
 */
function dupaGoogle(parentId, sursa) {
  const p = one("SELECT id FROM parents WHERE id = ? AND created_at >= datetime('now', '-1 hour') AND utm_source IS NULL AND aflat_de_la IS NULL", parentId);
  if (!p) return false;
  return areCeva(salveaza('parents', parentId, sursa));
}

/** Conturile reale (fără cele demo și fără administratorii platformei), cu tipul lor. */
function conturi() {
  const familii = all("SELECT 'familie' AS tip, created_at, utm_source, utm_campaign, aflat_de_la, aflat_text FROM parents WHERE email NOT LIKE '%@demo.skoolplay.ro'");
  const profesori = all(
    `SELECT CASE WHEN EXISTS (SELECT 1 FROM org_members m JOIN organizations o ON o.id = m.org_id WHERE m.user_id = u.id AND o.type IN ('gradinita', 'after_school'))
                 AND NOT EXISTS (SELECT 1 FROM org_members m JOIN organizations o ON o.id = m.org_id WHERE m.user_id = u.id AND o.type = 'scoala') THEN 'centru' ELSE 'scoala' END AS tip,
            u.created_at, u.utm_source, u.utm_campaign, u.aflat_de_la, u.aflat_text
       FROM users u
      WHERE u.is_superadmin = 0
        AND NOT EXISTS (SELECT 1 FROM org_members m JOIN organizations o ON o.id = m.org_id WHERE m.user_id = u.id AND o.demo = 1)`,
  );
  return [...familii, ...profesori];
}

/** Tabelul pentru panoul platformei: pe sursa UTM și pe răspuns, în ultimele `zile` zile și de la început. */
function raport(zile = 30) {
  zile = Math.min(366, Math.max(1, Math.round(Number(zile) || 30)));
  const de = one(`SELECT datetime('now', '-${zile} days') AS d`).d;
  const lista = conturi();
  const grupeaza = (cheie, detaliu) => {
    const m = new Map();
    for (const c of lista) {
      const k = cheie(c);
      if (!m.has(k)) m.set(k, { cheie: k, familie: 0, scoala: 0, centru: 0, perioada: 0, total: 0, detalii: new Map() });
      const x = m.get(k);
      x.total++;
      if (c.created_at >= de) {
        x.perioada++;
        x[c.tip]++;
        const d = detaliu?.(c);
        if (d) x.detalii.set(d, (x.detalii.get(d) || 0) + 1);
      }
    }
    return [...m.values()]
      .map((x) => ({ ...x, detalii: [...x.detalii].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([text, n]) => ({ text, n })) }))
      .sort((a, b) => (a.cheie === null) - (b.cheie === null) || b.perioada - a.perioada || b.total - a.total);
  };
  const surse = grupeaza((c) => c.utm_source || null, (c) => c.utm_campaign);
  const raspunsuri = grupeaza((c) => c.aflat_de_la || null, (c) => (c.aflat_de_la === 'altul' ? c.aflat_text : null))
    .map((x) => ({ ...x, nume: x.cheie ? AFLAT[x.cheie] || x.cheie : null }));
  const perioada = lista.filter((c) => c.created_at >= de).length;
  return { zile, de, conturi: { perioada, total: lista.length }, surse, raspunsuri };
}

module.exports = { AFLAT, UTM, COLOANE, curata, salveaza, dupaGoogle, raport };
