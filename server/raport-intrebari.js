'use strict';
// Întrebări raportate ca greșite: butonul 🚩 de pe fiecare întrebare (jocuri, teme, aplicația pentru familii).
// Oricine poate raporta (și fără cont), cu o limită pe adresă; administratorul platformei le vede în panou.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

const MOTIVE = {
  raspuns: 'Răspunsul marcat corect e greșit',
  doua: 'Mai multe variante sunt corecte',
  scriere: 'Greșeală de scriere sau de exprimare',
  neclar: 'Întrebarea nu se înțelege',
  imagine: 'Desenul (emoji) nu se potrivește',
  altceva: 'Altceva',
};

const text = (v, max) => {
  const s = v == null ? '' : String(v).replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
};

// cel mult 20 de raportări pe oră de la aceeași adresă
const limite = new Map();
function verificaLimita(ip) {
  const acum = Date.now();
  const e = limite.get(ip);
  if (!e || acum - e.t > 3600e3) return void limite.set(ip, { t: acum, n: 1 });
  if (++e.n > 20) throw new HttpError(429, 'Ai trimis multe raportări. Mulțumim! Mai încearcă peste o oră.');
}

function adauga(body, { userId = null, ip = '' } = {}) {
  verificaLimita(ip);
  const b = body || {};
  const prompt = text(b.prompt, 600);
  if (!prompt) throw new HttpError(400, 'Lipsește întrebarea.');
  const motiv = Object.hasOwn(MOTIVE, b.motiv) ? b.motiv : 'altceva';
  const choices = Array.isArray(b.choices) ? b.choices.slice(0, 8).map((c) => text(c, 200) || '') : [];
  const visual = text(b.visual, 120);
  const corect = text(b.corect, 200);
  const comentariu = text(b.comentariu, 500);
  // aceeași întrebare raportată de mai multe ori: o singură intrare deschisă (crește doar numărul)
  const cheie = `${visual || ''}|${prompt}|${corect || ''}`.slice(0, 900);
  const deschisa = one("SELECT id FROM intrebari_raportate WHERE cheie = ? AND stare = 'noua'", cheie);
  run(
    `INSERT INTO intrebari_raportate (cheie, prompt, visual, choices, corect, subject, topic, lectie, gen, motiv, comentariu, sursa, user_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    cheie, prompt, visual, JSON.stringify(choices), corect, text(b.subject, 40), text(b.topic, 120), text(b.lectie, 80), text(b.gen, 80),
    motiv, comentariu, text(b.sursa, 120), userId,
  );
  return { ok: true, repetata: !!deschisa };
}

/** Lista pentru administrator: raportările aceleiași întrebări sunt grupate. */
function lista(stare = 'noua') {
  const rows = all(
    `SELECT r.*, u.name AS user_name, u.email AS user_email FROM intrebari_raportate r
     LEFT JOIN users u ON u.id = r.user_id WHERE r.stare = ? ORDER BY r.id DESC LIMIT 500`,
    stare,
  );
  const grupe = new Map();
  for (const r of rows) {
    const g = grupe.get(r.cheie);
    const rap = { id: r.id, motiv: MOTIVE[r.motiv] || r.motiv, comentariu: r.comentariu, sursa: r.sursa, cine: r.user_name || r.user_email || null, la: r.created_at };
    if (g) (g.raportari.push(rap), g.ids.push(r.id));
    else
      grupe.set(r.cheie, {
        id: r.id, ids: [r.id], prompt: r.prompt, visual: r.visual, choices: JSON.parse(r.choices || '[]'), corect: r.corect,
        subject: r.subject, topic: r.topic, lectie: r.lectie, gen: r.gen, stare: r.stare, la: r.created_at, rezolvat_la: r.rezolvat_la, raportari: [rap],
      });
  }
  return [...grupe.values()];
}

const numarNoi = () => one("SELECT COUNT(DISTINCT cheie) AS n FROM intrebari_raportate WHERE stare = 'noua'").n;

/** Marchează toată grupa (aceeași întrebare) ca rezolvată, ignorată sau din nou nouă. */
function schimbaStare(id, stare) {
  if (!['rezolvata', 'ignorata', 'noua'].includes(stare)) throw new HttpError(400, 'Stare necunoscută.');
  const r = one('SELECT cheie FROM intrebari_raportate WHERE id = ?', id);
  if (!r) throw new HttpError(404, 'Nu am găsit raportarea.');
  run(
    `UPDATE intrebari_raportate SET stare = ?, rezolvat_la = CASE WHEN ? = 'noua' THEN NULL ELSE datetime('now') END WHERE cheie = ?`,
    stare, stare, r.cheie,
  );
  return r.cheie;
}

module.exports = { MOTIVE, adauga, lista, numarNoi, schimbaStare };
