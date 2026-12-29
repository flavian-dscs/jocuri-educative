// 🗓️ Pachetele de sezon (Ș4) și zilele de sărbătoare la grădiniță (G3), pe server.
// Datele stau în public/js/sezon/ (aceleași fișiere le folosesc și paginile): pachete.js (ferestrele de timp) și
// scoala.js (întrebările pe clase). Aici: ce pachet e activ azi (ora României), întrebările pentru Provocarea zilei,
// teme, testul de unitate și jocul de acasă, și locul zilelor de sărbătoare în anul unei grupe de grădiniță (fără să se sară vreo săptămână:
// pachetul stă „după săptămâna N”, ca o pauză de 2–3 zile).
const S = require('../public/js/sezon/pachete.js');
const SC = require('../public/js/sezon/scoala.js');
const { db, all, run } = require('./db');
const { HttpError } = require('./auth');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_plan_sarbatori (
  grupa_id   INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  pachet_id  TEXT NOT NULL,
  dupa_slot  INTEGER NOT NULL CHECK (dupa_slot BETWEEN 0 AND 36),
  facut      INTEGER NOT NULL DEFAULT 0,
  facut_la   TEXT,
  PRIMARY KEY (grupa_id, pachet_id)
);
`);

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const scurt = (p) => ({ id: p.id, nume: p.nume, icon: p.icon, perioada: S.perioada(p), ziua: S.ziua(p), despre: p.despre, zile: p.zile });

/** Pachetele active la data dată (implicit azi, în România). */
const active = (zi = azi()) => S.active(zi).map(scurt);

/** Întrebările de pachet din lecțiile date (în forma întrebărilor profesorilor), de pus lângă ele în Provocare și teme. */
const caProfesor = (lectii, grade) => SC.caProfesor((lectii || []).filter((id) => S.dinLectie(id)), grade);

/** Jocul de acasă (⚡ Întrebări rapide): domeniul „de sezon”, cât e un pachet activ și are întrebări pentru clasă. */
function domeniuAcasa(clasa, zi = azi()) {
  const p = S.active(zi).find((x) => SC.pentru(x.id, clasa).length >= 3);
  return p ? { id: 'sezon', icon: p.icon, nume: `De sezon: ${p.nume}`, pachet: p.id } : null;
}
/** n întrebări din pachetul activ, pentru clasă, cu variantele amestecate: { prompt, visual, choices, corect }. */
function intrebariAcasa(clasa, n = 10, zi = azi()) {
  const d = domeniuAcasa(clasa, zi);
  if (!d) return [];
  const amesteca = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return amesteca(SC.pentru(d.pachet, clasa)).slice(0, n).map((q) => {
    const choices = amesteca([q.corect, ...q.gresite]);
    return { prompt: q.intrebare, visual: q.emoji || null, choices, corect: choices.indexOf(q.corect), explicatie: q.explicatie };
  });
}

// ---------------------------------------------------------------- 📋 testul de unitate la școală
// Hotărârea lui Flavian (29.12.2026): testele de unitate iau și întrebări din pachete. Pachetele sunt deja o unitate a
// materiei „Tradiții românești” în jocurile clasei („🗓️ Pachete de sezon”, fiecare pachet o lecție); aceeași unitate
// apare și la „📋 Teste de unitate”. La testul nou sunt bifate pachetele a căror perioadă a început în anul școlar de
// acum (celelalte se pot bifa de mână). Întrebările ajung la test pe aceeași cale ca la teme (caProfesor).
const UNITATE = '🗓️ Pachete de sezon';
const cheieUnitate = (grade) => `${grade}|${S.MATERIE}|${UNITATE}`;
/** Ziua în care începe perioada pachetului, în anul școlar al zilei date (anul școlar: 1 septembrie – 31 august). */
function inceputInAn(p, zi = azi()) {
  const [an, luna] = [Number(zi.slice(0, 4)), Number(zi.slice(5, 7))];
  const start = luna >= 9 ? an : an - 1;
  const y = p.de[0] >= 8 ? start : start + 1;
  return `${y}-${String(p.de[0]).padStart(2, '0')}-${String(p.de[1]).padStart(2, '0')}`;
}
/** Unitatea pachetelor pentru o clasă: lecțiile (pachetele cu întrebări pentru clasă), cu `bifat` = perioada a început. */
function unitate(grade, zi = azi()) {
  const lectii = S.PACHETE.map((p) => ({ p, n: SC.pentru(p.id, grade).length }))
    .filter((x) => x.n > 0)
    .map(({ p, n }) => ({ id: S.lectie(p, grade), titlu: `${p.icon} ${p.nume}`, perioada: S.perioada(p), intrebari: n, bifat: inceputInAn(p, zi) <= zi }));
  return lectii.length ? { cheie: cheieUnitate(grade), subject: S.MATERIE, unitate: UNITATE, sezon: true, lectii } : null;
}
/** Lecțiile unității pachetelor, după cheie (null dacă cheia nu e a unității pachetelor). */
const lectiiUnitate = (k) => {
  const m = /^([0-4])\|/.exec(String(k || ''));
  return m && k === cheieUnitate(Number(m[1])) ? unitate(Number(m[1]))?.lectii.map((l) => l.id) || null : null;
};

// ---------------------------------------------------------------- 🌟 zilele de sărbătoare în anul grupei
/** Pentru fiecare pachet: după ce săptămână din plan stă (0: scos din anul grupei), dacă e făcut. */
function sarbatori(grupaId) {
  const r = new Map(all('SELECT * FROM gr_plan_sarbatori WHERE grupa_id = ?', grupaId).map((x) => [x.pachet_id, x]));
  return S.PACHETE.map((p) => {
    const x = r.get(p.id);
    return { ...scurt(p), dupa: x ? x.dupa_slot : p.dupa, propus: p.dupa, facut: !!x?.facut, facut_la: x?.facut_la || null };
  });
}
/** Mută (dupa = 1…36), scoate (dupa = 0) sau bifează (facut) un pachet în anul grupei. */
function seteaza(gr, pachetId, { dupa, facut } = {}) {
  const p = S.pachet(pachetId);
  if (!p) throw new HttpError(404, 'Ziua de sărbătoare nu există.');
  const vechi = sarbatori(gr.id).find((x) => x.id === p.id);
  const d = dupa === undefined ? vechi.dupa : Number(dupa);
  if (!Number.isInteger(d) || d < 0 || d > 36) throw new HttpError(400, 'Alegeți săptămâna după care vine ziua de sărbătoare.');
  const f = facut === undefined ? vechi.facut : !!facut;
  run(`INSERT INTO gr_plan_sarbatori (grupa_id, pachet_id, dupa_slot, facut, facut_la) VALUES (?, ?, ?, ?, CASE WHEN ? THEN datetime('now') ELSE NULL END)
       ON CONFLICT (grupa_id, pachet_id) DO UPDATE SET dupa_slot = excluded.dupa_slot, facut = excluded.facut,
       facut_la = CASE WHEN excluded.facut = 0 THEN NULL WHEN gr_plan_sarbatori.facut = 1 THEN gr_plan_sarbatori.facut_la ELSE excluded.facut_la END`,
  gr.id, p.id, d, f ? 1 : 0, f ? 1 : 0);
  return sarbatori(gr.id);
}

module.exports = { S, SC, azi, active, caProfesor, domeniuAcasa, intrebariAcasa, UNITATE, cheieUnitate, inceputInAn, unitate, lectiiUnitate, sarbatori, seteaza };
