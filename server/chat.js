'use strict';
// Chatul dintre prieteni, în aplicația pentru familii.
//  - doar între prieteni aprobați de ambii părinți, doar cu Premium (pentru cine scrie), între 8:00 și 20:00;
//  - pregătitoare și clasa I: doar fraze gata făcute și emoji; de la clasa a II-a: și text scurt (cel mult 200 de caractere;
//    decizia lui Flavian, 26.12.2026);
//  - filtru: cuvinte urâte, amenințări, linkuri, numere de telefon, emailuri, conturi de pe alte aplicații,
//    cereri de adresă, parolă sau poze. Mesajul oprit nu ajunge la prieten, iar părintele e anunțat;
//  - părintele citește tot și poate opri chatul; „Raportează” oprește conversația până o verifică administratorul.
const { one, all, run } = require('./db');

const ORE = { de_la: 8, pana_la: 20 };
const MAX_TEXT = 200;
const MAX_ZI = 150;
const FRAZE = [
  'Salut! 👋',
  'Bravo! 👏',
  'Hai să facem o lecție! 📚',
  'Am terminat o lecție! ✅',
  'Sunt la o unitate nouă! 🗺️',
  'Am urcat în ligă! 🏆',
  'Ești în formă! 🔥',
  'Te provoc săptămâna asta! ⚔️',
  'Hai că poți! 💪',
  'Tu ce lecție faci? 🤔',
  'Mulțumesc! 😊',
  'Pa! 👋',
];
const EMOJI = ['😀', '😂', '😍', '👍', '👏', '🔥', '⭐', '🎉', '💪', '🦉', '❤️', '😮'];

// ---------- filtrul ----------
// litere care arată ca cele latine (chirilice, grecești): „рula” cu „р” chirilic e tot „pula”
const SOSII = { а: 'a', в: 'b', е: 'e', ё: 'e', к: 'k', м: 'm', н: 'h', о: 'o', р: 'p', с: 'c', т: 't', у: 'y', х: 'x', і: 'i', ї: 'i', ј: 'j', ѕ: 's', ԁ: 'd', ӏ: 'l', ь: 'b', α: 'a', β: 'b', ε: 'e', η: 'n', ι: 'i', κ: 'k', μ: 'u', ν: 'v', ο: 'o', ρ: 'p', τ: 't', υ: 'u', χ: 'x', ω: 'w' };
/** Cifrele din orice alfabet (arabe, devanagari…) → 0–9 (cifrele lățite le face NFKC). */
function cifreAscii(t) {
  // cifrele fiecărui alfabet stau la rând (0…9) în Unicode: poziția în șirul de cifre dă valoarea
  return t.replace(/[^\x00-\x7f]/gu, (d) => {
    if (!/\p{Nd}/u.test(d)) return d;
    const cp = d.codePointAt(0);
    let k = 0;
    while (k < 60 && /\p{Nd}/u.test(String.fromCodePoint(cp - k - 1))) k++;
    return String(k % 10);
  });
}
/** Textul „curățat” de trucuri: forme lățite, caractere invizibile, litere-sosii, cifre străine, puncte ciudate. */
function curat(text) {
  return cifreAscii(String(text).normalize('NFKC').replace(/\p{Cf}/gu, ''))
    .toLowerCase()
    .replace(/[\u0400-\u04ff\u0370-\u03ff]/g, (c) => SOSII[c] || c)
    .replace(/[。｡․∙·•]/g, '.');
}
/** Fără diacritice (ș → s, ă → a). */
const faraDiacritice = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');
/** Litere mici, fără diacritice, cu „l33t” întors în litere și literele repetate strânse („proooost” → „prost”). */
function normal(text) {
  return faraDiacritice(curat(text))
    .replace(/[0@4$31!|7]/g, (c) => ({ 0: 'o', '@': 'a', 4: 'a', $: 's', 3: 'e', 1: 'i', '!': 'i', '|': 'i', 7: 't' })[c])
    .replace(/(.)\1{2,}/g, '$1');
}
const CUVINTE = new Set(['pula', 'puli', 'pulii', 'muie', 'fut', 'fute', 'futi', 'cur', 'curu', 'prost', 'proasta', 'prostule', 'proasto', 'prostanac', 'laba', 'sloboz', 'dracu', 'mata', 'matii', 'mortii', 'boule', 'porcule', 'animalule', 'grasule', 'grasano', 'ratato', 'ratatule', 'fraiere', 'fraiero', 'taci', 'tacii']);
const RADACINI = ['pizd', 'futu', 'futut', 'muist', 'curv', 'tarf', 'idiot', 'dobitoc', 'tampit', 'retard', 'jeg', 'labagi', 'bulangi', 'poponar', 'nesimtit', 'handicap', 'cacat', 'kkt', 'pisat', 'imbecil', 'cretin', 'debil', 'nenorocit', 'javr', 'zdreant', 'sugaci'];
const FRAZE_RELE = ['te omor', 'te bat', 'te ucid', 'te tai', 'sinucid', 'sa mori', 'nu mai vorbi cu', 'nu esti prieten', 'te urasc', 'urasc'];
const APLICATII = ['whatsapp', 'whats', 'insta', 'instagram', 'tiktok', 'tik tok', 'snap', 'snapchat', 'discord', 'telegram', 'facebook', 'messenger', 'viber', 'signal', 'roblox', 'youtube', 'twitch', 'skype', 'zoom'];
const PERSONALE = ['unde stai', 'unde locuiesti', 'adresa', 'strada', 'str ', 'bloc', 'parola', 'pass', 'password', 'pin', 'telefon', 'nr tau', 'numarul tau', 'numar de', 'poza', 'poze', 'fotografie', 'selfie', 'camera', 'vino la mine', 'ne vedem', 'nu le spune', 'nu spune', 'secret',
  // întâlniri
  'ne intalnim', 'sa ne intalnim', 'intalnire', 'ne gasim', 'te astept la', 'te astept in', 'vin la tine', 'vii la mine', 'vino la', 'hai la mine', 'hai la tine', 'la mine acasa', 'la tine acasa'];
// adrese: tipul străzii (cu un nume după el) sau „nr / ap / bl / sc / et” urmat de un număr
const ADRESA = /\b(bulevardul|bulevard|bdul|bd|calea(?!\s+lactee)|soseaua|aleea|splaiul|strada|str)\b\.?\s+[a-z]{3,}|\b(nr|numarul|ap|apartament|apartamentul|bl|sc|scara|et|etaj|etajul|sector|sectorul)\b\.?\s*\d/;
// cifrele scrise cu litere („zero șapte doi doi…”)
const NUMERE = new Set(['zero', 'unu', 'una', 'doi', 'doua', 'trei', 'patru', 'cinci', 'sase', 'sapte', 'opt', 'noua', 'zece']);
/** Câte cifre (scrise cu cifre sau cu litere) are mesajul și dacă e doar din numere (o bucată de număr de telefon). */
function numere(text) {
  const t = faraDiacritice(curat(text));
  const cifre = (t.match(/\d/g) || []).length;
  const cuvinte = t.split(/[^a-z0-9]+/).filter(Boolean);
  const scrise = cuvinte.filter((w) => NUMERE.has(w)).length;
  const litere = t.replace(/\d/g, ' ').split(/[^a-z]+/).filter((w) => w && !NUMERE.has(w)).join('').length;
  return { cifre, scrise, doarNumere: cifre + scrise > 0 && litere <= 2 };
}

/**
 * Întoarce motivul pentru care mesajul e oprit, sau null dacă e în regulă.
 * inainte: mesajele de dinainte ale copilului către același prieten (cel mai nou primul), ca un număr de telefon
 * trimis „pe bucăți” („0722”, „123”, „456”) să fie oprit și el.
 */
function verifica(text, inainte = []) {
  const t = curat(text);
  const simplu = faraDiacritice(t);
  if (/(https?:\/\/|www\.|\b[a-z0-9-]{2,}\s*\.\s*(ro|com|net|org|io|me|ly|gg|tv|app|co|eu|info|xyz)\b)/i.test(t)) return 'link';
  if (/\S+@\S+\.\S+/.test(t) || /\b(gmail|yahoo|hotmail|outlook|proton|protonmail|icloud|ymail)\b/i.test(t) || /\w\s*[([{]\s*(at|a|arond)\s*[)\]}]\s*\w/i.test(t)) return 'email';
  if ((t.match(/\d/g) || []).length >= 5 || /(\d[\s.\-/]*){5,}/.test(t)) return 'telefon';
  const nr = numere(text);
  if (nr.scrise + nr.cifre >= 5 || (nr.doarNumere && nr.scrise >= 4)) return 'telefon';
  if (nr.doarNumere) {
    // bucățile de număr trimise una după alta (doar mesajele care sunt numai numere, la rând)
    let total = nr.cifre + nr.scrise;
    for (const m of inainte) {
      const x = numere(m);
      if (!x.doarNumere) break;
      total += x.cifre + x.scrise;
    }
    if (total >= 7) return 'telefon';
  }
  if (/(^|\s)@\w{2,}/.test(t)) return 'cont';
  const n = normal(text);
  // „p u l a” / „p.u.l.a” → „pula”
  const lipit = n.replace(/\b(\w)[\s.\-_*]+(?=\w\b)/g, '$1');
  const cuvinte = [...new Set([...n.split(/[^a-z]+/), ...lipit.split(/[^a-z]+/)])].filter(Boolean);
  if (cuvinte.some((w) => CUVINTE.has(w) || RADACINI.some((r) => w.startsWith(r)))) return 'cuvinte';
  const fraza = ` ${n.replace(/[^a-z]+/g, ' ')} `;
  if (FRAZE_RELE.some((f) => fraza.includes(` ${f} `))) return 'cuvinte';
  if (APLICATII.some((a) => fraza.includes(` ${a} `) || cuvinte.includes(a.replace(' ', '')))) return 'aplicatie';
  if (PERSONALE.some((p) => fraza.includes(` ${p.trim()} `) || (p.endsWith(' ') && fraza.includes(` ${p}`)))) return 'personal';
  if (ADRESA.test(simplu)) return 'personal';
  return null;
}
const MOTIVE = {
  link: 'un link',
  email: 'o adresă de email',
  telefon: 'un număr (de telefon?)',
  cont: 'un cont de pe altă aplicație',
  cuvinte: 'cuvinte nepotrivite',
  aplicatie: 'numele altei aplicații',
  personal: 'informații personale (adresă, telefon, parolă, poze sau întâlniri)',
};

// ---------- cine cu cine poate vorbi ----------
const F = () => require('./familie');
const C = () => require('./comunitate');
const ora = () => {
  if (process.env.ZI_ORA != null) return Number(process.env.ZI_ORA);
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
};
const deschis = () => ora() >= ORE.de_la && ora() < ORE.pana_la;
const pereche = (a, b) => one("SELECT * FROM prietenii WHERE stare = 'prieteni' AND ((din = ? AND spre = ?) OR (din = ? AND spre = ?))", a, b, b, a);
const modul = (s) => ((F().gradeOf(s) || 0) < 2 ? 'fraze' : 'text');

/** Poate `s` să-i scrie lui `alt`? Întoarce { poate, motiv }. */
function stare(s, alt) {
  const p = pereche(s.id, alt.id);
  if (!p) return { poate: false, motiv: 'prieteni', text: 'Puteți vorbi doar cu prietenii aprobați de părinți.' };
  if (p.chat_blocat) return { poate: false, motiv: 'raportat', text: 'Chatul e oprit până îl verificăm. Părinții voștri știu.' };
  if (one('SELECT chat_oprit FROM students WHERE id = ?', s.id).chat_oprit) return { poate: false, motiv: 'oprit', text: 'Chatul e oprit de părinte.' };
  if (one('SELECT chat_oprit FROM students WHERE id = ?', alt.id).chat_oprit) return { poate: false, motiv: 'oprit-alt', text: `${alt.first_name} nu poate folosi chatul acum.` };
  if (!F().premiumCopil(s.id)) return { poate: false, motiv: 'premium', text: 'Chatul cu prietenii nu e deschis încă. ⭐' };
  if (!deschis()) return { poate: false, motiv: 'ora', text: `Chatul e deschis între ${ORE.de_la}:00 și ${ORE.pana_la}:00. Ne vedem mâine! 🌙` };
  return { poate: true };
}

const out = (m, eu) => ({ id: m.id, al_meu: m.din === eu, text: m.text, blocat: m.stare === 'blocat', cand: m.created_at, raportat: !!m.raportat });
function conversatie(aId, bId, { pentru, toate = false, limit = 100 } = {}) {
  return all(
    `SELECT m.*, (SELECT 1 FROM raportari r WHERE r.mesaj_id = m.id) AS raportat FROM mesaje m
     WHERE ((m.din = ? AND m.spre = ?) OR (m.din = ? AND m.spre = ?)) ${toate ? '' : "AND (m.stare = 'trimis' OR m.din = ?)"}
     ORDER BY m.id DESC LIMIT ?`,
    ...[aId, bId, bId, aId],
    ...(toate ? [] : [pentru]),
    limit,
  )
    .reverse()
    .map((m) => out(m, pentru));
}

/** Ce vede copilul când deschide chatul cu un prieten. */
function deschide(s, altId) {
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', altId);
  if (!alt || !pereche(s.id, alt.id)) return null;
  run("UPDATE mesaje SET citit = 1 WHERE spre = ? AND din = ? AND citit = 0 AND stare = 'trimis'", s.id, alt.id);
  return {
    prieten: C().public_(alt),
    mesaje: conversatie(s.id, alt.id, { pentru: s.id }),
    ...stare(s, alt),
    mod: modul(s),
    fraze: FRAZE,
    emoji: EMOJI,
    max: MAX_TEXT,
    ore: ORE,
  };
}

const parintiiCopilului = (id) => all('SELECT parent_id AS id FROM family_children WHERE student_id = ?', id);
const anunta = (studentId, mesaj) => {
  for (const p of parintiiCopilului(studentId)) require('./push').laParinte(p.id, mesaj).catch(() => {});
};

/** Trimite un mesaj: { fraza: index } sau { emoji } sau { text } (de la clasa a II-a). */
function trimite(s, altId, body) {
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', altId);
  if (!alt) return { cod: 404, eroare: 'Nu am găsit prietenul.' };
  const st = stare(s, alt);
  if (!st.poate) return { cod: st.motiv === 'premium' ? 402 : 403, eroare: st.text };
  let text;
  if (body?.fraza != null) text = FRAZE[Number(body.fraza)];
  else if (body?.emoji != null) text = EMOJI.includes(body.emoji) ? body.emoji : null;
  else if (body?.text != null) {
    if (modul(s) !== 'text') return { cod: 400, eroare: 'Alege una dintre frazele de mai jos.' };
    text = String(body.text).replace(/\s+/g, ' ').trim();
    if (!text) return { cod: 400, eroare: 'Scrie un mesaj.' };
    if (text.length > MAX_TEXT) return { cod: 400, eroare: `Mesajul poate avea cel mult ${MAX_TEXT} de caractere.` };
  }
  if (!text) return { cod: 400, eroare: 'Mesaj necunoscut.' };
  const ultim = one('SELECT created_at FROM mesaje WHERE din = ? ORDER BY id DESC LIMIT 1', s.id);
  if (ultim && Date.now() - Date.parse(ultim.created_at.replace(' ', 'T') + 'Z') < 1500) return { cod: 429, eroare: 'Mai încet, te rog! 🙂' };
  if (one("SELECT COUNT(*) AS n FROM mesaje WHERE din = ? AND created_at >= datetime('now', '-1 day')", s.id).n >= MAX_ZI) return { cod: 429, eroare: 'Ai trimis multe mesaje azi. Continuăm mâine!' };
  const inainte = body?.text != null ? all("SELECT text FROM mesaje WHERE din = ? AND spre = ? AND created_at >= datetime('now', '-1 hour') ORDER BY id DESC LIMIT 10", s.id, alt.id).map((m) => m.text) : [];
  const motiv = body?.text != null ? verifica(text, inainte) : null;
  const id = Number(run('INSERT INTO mesaje (din, spre, text, stare, motiv) VALUES (?, ?, ?, ?, ?)', s.id, alt.id, text, motiv ? 'blocat' : 'trimis', motiv).lastInsertRowid);
  if (motiv) {
    anunta(s.id, { title: `💬 Un mesaj al ${require('./limba').alCui(s.first_name, s.gender)} a fost oprit`, body: `Mesajul către ${alt.first_name} conținea ${MOTIVE[motiv]} și nu a fost trimis. Îl puteți vedea în zona părintelui.`, tag: `chat-blocat-${s.id}` });
    return { cod: 422, eroare: 'Mesajul nu a putut fi trimis. Fără linkuri, numere, adrese sau cuvinte urâte! 🙂', mesaj: out(one('SELECT * FROM mesaje WHERE id = ?', id), s.id) };
  }
  return { mesaj: out(one('SELECT * FROM mesaje WHERE id = ?', id), s.id) };
}

/** Copilul raportează un mesaj primit: conversația se oprește până o verifică administratorul. */
function raporteaza(s, mesajId) {
  const m = one("SELECT * FROM mesaje WHERE id = ? AND spre = ? AND stare = 'trimis'", mesajId, s.id);
  if (!m) return false;
  run('INSERT OR IGNORE INTO raportari (mesaj_id, de_la) VALUES (?, ?)', m.id, s.id);
  run('UPDATE prietenii SET chat_blocat = 1 WHERE (din = ? AND spre = ?) OR (din = ? AND spre = ?)', m.din, m.spre, m.spre, m.din);
  const autor = one('SELECT first_name, gender FROM students WHERE id = ?', m.din);
  anunta(s.id, { title: `🚩 ${s.first_name} a raportat un mesaj`, body: `Mesajul de la ${autor?.first_name}: „${m.text.slice(0, 80)}”. Chatul dintre ei e oprit până îl verificăm.`, tag: `raport-${m.id}` });
  anunta(m.din, { title: `🚩 Un mesaj al ${require('./limba').alCui(autor?.first_name, autor?.gender)} a fost raportat`, body: 'Chatul cu acest prieten e oprit până îl verificăm. Puteți citi conversația în zona părintelui.', tag: `raport-${m.id}` });
  return true;
}

// ---------- pentru părinte ----------
function pentruParinte(parentId) {
  const copii = all('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1 ORDER BY f.created_at', parentId);
  return copii.map((c) => ({
    id: c.id,
    first_name: c.first_name,
    gender: c.gender,
    chat_oprit: !!c.chat_oprit,
    mod: modul(c),
    conversatii: C()
      .prieteniDe(c.id)
      .map((x) => {
        const ultim = one('SELECT * FROM mesaje WHERE (din = ? AND spre = ?) OR (din = ? AND spre = ?) ORDER BY id DESC LIMIT 1', c.id, x.id, x.id, c.id);
        const nr = one("SELECT COUNT(*) AS n, SUM(stare = 'blocat') AS blocate FROM mesaje WHERE (din = ? AND spre = ?) OR (din = ? AND spre = ?)", c.id, x.id, x.id, c.id);
        return { prieten: C().public_(x), total: nr.n, blocate: nr.blocate || 0, ultim: ultim ? { text: ultim.text, al_lui: ultim.din === c.id, cand: ultim.created_at, blocat: ultim.stare === 'blocat' } : null, raportat: !!pereche(c.id, x.id)?.chat_blocat };
      })
      .filter((x) => x.total)
      .sort((a, b) => (b.ultim.cand > a.ultim.cand ? 1 : -1)),
  }));
}
/** Părintele citește tot, inclusiv mesajele oprite de filtru. */
function citestePentruParinte(copil, altId) {
  return all(
    `SELECT m.*, (SELECT 1 FROM raportari r WHERE r.mesaj_id = m.id) AS raportat FROM mesaje m
     WHERE (m.din = ? AND m.spre = ?) OR (m.din = ? AND m.spre = ?) ORDER BY m.id DESC LIMIT 300`,
    copil.id,
    altId,
    altId,
    copil.id,
  )
    .reverse()
    .map((m) => ({ ...out(m, copil.id), motiv: m.motiv ? MOTIVE[m.motiv] : null }));
}

// ---------- pentru administrator ----------
function raportari() {
  return all(
    `SELECT r.*, m.text, m.din, m.spre, m.created_at AS trimis_la, a.first_name AS autor, b.first_name AS raportor FROM raportari r
     JOIN mesaje m ON m.id = r.mesaj_id JOIN students a ON a.id = m.din JOIN students b ON b.id = r.de_la
     ORDER BY r.stare = 'deschisa' DESC, r.id DESC LIMIT 100`,
  ).map((r) => ({ ...r, context: r.stare === 'deschisa' ? conversatie(r.din, r.spre, { pentru: r.din, toate: true, limit: 12 }).map((x) => ({ ...x, de: x.al_meu ? r.autor : r.raportor })) : [] }));
}
/** decizie: 'redeschide' (mesajul era în regulă) sau 'opreste' (prietenia se încheie). */
function rezolva(id, decizie) {
  const r = one("SELECT r.*, m.din, m.spre FROM raportari r JOIN mesaje m ON m.id = r.mesaj_id WHERE r.id = ? AND r.stare = 'deschisa'", id);
  if (!r) return false;
  run("UPDATE raportari SET stare = 'rezolvata', decizie = ?, rezolvat_la = datetime('now') WHERE id = ?", decizie, id);
  if (decizie === 'opreste') C().sterge(r.din, r.spre);
  else if (!one("SELECT 1 AS x FROM raportari r JOIN mesaje m ON m.id = r.mesaj_id WHERE r.stare = 'deschisa' AND ((m.din = ? AND m.spre = ?) OR (m.din = ? AND m.spre = ?))", r.din, r.spre, r.spre, r.din))
    run('UPDATE prietenii SET chat_blocat = 0 WHERE (din = ? AND spre = ?) OR (din = ? AND spre = ?)', r.din, r.spre, r.spre, r.din);
  return true;
}

const necitite = (studentId) => one("SELECT COUNT(*) AS n FROM mesaje WHERE spre = ? AND citit = 0 AND stare = 'trimis'", studentId).n;
const necititeDe = (studentId) => Object.fromEntries(all("SELECT din, COUNT(*) AS n FROM mesaje WHERE spre = ? AND citit = 0 AND stare = 'trimis' GROUP BY din", studentId).map((r) => [r.din, r.n]));

module.exports = { FRAZE, EMOJI, ORE, MAX_TEXT, verifica, normal, stare, deschide, trimite, raporteaza, pentruParinte, citestePentruParinte, raportari, rezolva, necitite, necititeDe };
