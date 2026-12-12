'use strict';
// Recapitularea lecțiilor: o lecție lucrată cu clasa revine după 1 zi, apoi după 1 săptămână, apoi după 1 lună.
// Dacă la recapitulare clasa a știut, lecția trece la pasul următor; „aproape” o repetă la același pas,
// „greu” o ia de la capăt (mâine).
const { one, all, run } = require('./db');

const LECTIE = /^[1-4]-[a-z]+-[a-z0-9-]{1,60}$/;
const INTERVALE = [1, 7, 30]; // zile până la recapitularea de la pasul 0, 1, 2
const GATA = INTERVALE.length; // pasul la care lecția e „învățată”
const REZULTATE = ['bine', 'aproape', 'greu'];

const azi = () => new Date().toISOString().slice(0, 10);
function plus(zi, n) {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Lecțiile folosite cu clasa intră în calendar (doar prima dată). */
function porneste(classId, lessons, { manual = false, zi = azi() } = {}) {
  if (!classId) return 0;
  let n = 0;
  for (const l of new Set(lessons || [])) {
    if (typeof l !== 'string' || !LECTIE.test(l)) continue;
    if (manual) {
      // „Am predat azi”: calendarul lecției începe din nou de azi
      run(
        `INSERT INTO recaps (class_id, lesson, taught_on, step, due_on, source) VALUES (?, ?, ?, 0, ?, 'manual')
         ON CONFLICT (class_id, lesson) DO UPDATE SET taught_on = excluded.taught_on, step = 0, due_on = excluded.due_on, source = 'manual'`,
        classId, l, zi, plus(zi, INTERVALE[0]),
      );
      n++;
    } else n += Number(run('INSERT OR IGNORE INTO recaps (class_id, lesson, taught_on, step, due_on) VALUES (?, ?, ?, 0, ?)', classId, l, zi, plus(zi, INTERVALE[0])).changes);
  }
  return n;
}

/** Ce urmează pentru o lecție după recapitulare. */
function urmator(step, rezultat) {
  if (rezultat === 'greu') return { step: 0, zile: INTERVALE[0] };
  const s = rezultat === 'aproape' ? step : step + 1; // „bine” și „sări” trec mai departe
  return s >= GATA ? { step: GATA, zile: null } : { step: s, zile: INTERVALE[s] };
}

function aplica(classId, lesson, rezultat, zi = azi()) {
  const r = one('SELECT * FROM recaps WHERE class_id = ? AND lesson = ?', classId, lesson);
  if (!r || r.step >= GATA) return null;
  const u = urmator(r.step, rezultat);
  const due = u.zile == null ? null : plus(zi, u.zile);
  const ultim = REZULTATE.includes(rezultat) ? rezultat : r.last_result;
  run('UPDATE recaps SET step = ?, due_on = ?, last_on = ?, last_result = ? WHERE id = ?', u.step, due, REZULTATE.includes(rezultat) ? zi : r.last_on, ultim, r.id);
  return { lesson, rezultat, step: u.step, due_on: due };
}

const rezultatDin = (p) => (p >= 0.8 ? 'bine' : p >= 0.6 ? 'aproape' : 'greu');

function lista(classId) {
  return all('SELECT lesson, taught_on, step, due_on, last_on, last_result, source FROM recaps WHERE class_id = ? ORDER BY due_on IS NULL, due_on, lesson', classId);
}

module.exports = { porneste, aplica, urmator, rezultatDin, lista, plus, azi, INTERVALE, GATA, REZULTATE };
