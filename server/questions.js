'use strict';
// Întrebările și exercițiile adăugate de profesori: validare, tipuri și import din text.
const { HttpError } = require('./auth');
const { str, int, oneOf } = require('./validate');

const SUBJECTS = {
  matematica: 'Matematică',
  romana: 'Limba română',
  stiinte: 'Științe',
  engleza: 'Limba engleză',
  istorie: 'Istorie',
  geografie: 'Geografie',
  civica: 'Educație civică',
  dezvoltare: 'Dezvoltare personală',
  muzica: 'Muzică',
  arte: 'Arte vizuale',
};

const KINDS = {
  alegere: 'Variante de răspuns (A/B/C/D)',
  'adevarat-fals': 'Adevărat / Fals',
  numar: 'Răspuns cu număr',
  propozitie: 'Ordonează cuvintele în propoziție',
  silabe: 'Reconstruiește cuvântul din silabe',
};
const LEVELS = { normal: 'Normal', recapitulare: 'Recapitulare (mai ușor)' };

const pieces = (s) => String(s || '').split('/').map((x) => x.trim()).filter(Boolean);

/** Lecția din programă (id din public/games/shared/lectii*.js), opțională. */
function lessonId(v) {
  if (v == null || v === '') return null;
  const s = String(v).trim();
  if (!/^[1-4]-[a-z]+-[a-z0-9-]{1,60}$/.test(s)) throw new HttpError(400, 'Lecția aleasă nu este validă.');
  return s;
}

/** Validează și normalizează o întrebare primită de la browser. */
function questionFields(b) {
  const kind = oneOf(b.kind, 'Tipul exercițiului', Object.keys(KINDS));
  const q = {
    grade: int(b.grade, 'Clasa', { min: 1, max: 4 }),
    subject: oneOf(b.subject, 'Materia', Object.keys(SUBJECTS)),
    topic: str(b.topic, 'Tema', { required: false, max: 60 }),
    kind,
    prompt: str(b.prompt, 'Întrebarea', { required: !['propozitie', 'silabe'].includes(kind), max: 220 }),
    visual: str(b.visual, 'Imagine (emoji)', { required: false, max: 40 }),
    explanation: str(b.explanation, 'Explicația', { required: false, max: 300 }),
    level: oneOf(b.level || 'normal', 'Nivelul', Object.keys(LEVELS)),
    lesson: lessonId(b.lesson),
    answer: null,
    wrong: [],
  };
  if (kind === 'alegere') {
    q.answer = str(b.answer, 'Răspunsul corect', { max: 80 });
    const wrong = (Array.isArray(b.wrong) ? b.wrong : [b.wrong1, b.wrong2, b.wrong3]).map((w) => (w == null ? '' : String(w).trim())).filter(Boolean);
    if (!wrong.length) throw new HttpError(400, 'Scrie cel puțin un răspuns greșit.');
    if (wrong.length > 3) throw new HttpError(400, 'Pot fi cel mult 3 răspunsuri greșite.');
    for (const w of wrong) if (w.length > 80) throw new HttpError(400, 'Un răspuns poate avea cel mult 80 de caractere.');
    if (new Set([q.answer, ...wrong].map((x) => x.toLowerCase())).size !== wrong.length + 1) throw new HttpError(400, 'Răspunsurile trebuie să fie diferite între ele.');
    q.wrong = wrong;
  } else if (kind === 'adevarat-fals') {
    q.answer = oneOf(b.answer, 'Răspunsul corect', ['Adevărat', 'Fals']);
  } else if (kind === 'numar') {
    const n = int(String(b.answer ?? '').replace(/\s|\./g, ''), 'Răspunsul corect (număr)', { min: -1000000, max: 1000000 });
    q.answer = String(n);
  } else {
    const p = pieces(b.answer);
    if (p.length < 2 || p.length > 10) throw new HttpError(400, 'Scrie între 2 și 10 bucăți, despărțite prin „/” (de exemplu: Ana / are / mere).');
    if (p.some((x) => x.length > 30)) throw new HttpError(400, 'O bucată poate avea cel mult 30 de caractere.');
    q.answer = p.join(' / ');
    if (!q.prompt) q.prompt = kind === 'silabe' ? 'Formează cuvântul din silabe.' : 'Ordonează cuvintele ca să obții o propoziție.';
  }
  return q;
}

/**
 * Import din text: câte o întrebare pe rând, cu bucățile despărțite prin „|”:
 *   întrebare | răspuns corect | greșit 1 | greșit 2 | greșit 3   → variante
 *   întrebare | Adevărat (sau Fals, Da, Nu)                        → adevărat/fals
 *   întrebare | 42                                                 → număr
 *   întrebare | Ana / are / mere                                   → ordonare
 */
function parseImport(text, defaults) {
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) throw new HttpError(400, 'Lipește cel puțin un rând.');
  if (lines.length > 200) throw new HttpError(400, 'Poți importa cel mult 200 de întrebări odată.');
  return lines.map((line, i) => {
    const parts = line.split('|').map((x) => x.trim());
    const [prompt, answer, ...wrong] = parts;
    const w = wrong.filter(Boolean);
    let kind = 'alegere';
    let ans = answer;
    if (!w.length) {
      if (/^(adevărat|adevarat|da)$/i.test(answer || '')) (kind = 'adevarat-fals'), (ans = 'Adevărat');
      else if (/^(fals|nu)$/i.test(answer || '')) (kind = 'adevarat-fals'), (ans = 'Fals');
      else if (/^-?\d[\d.\s]*$/.test(answer || '')) kind = 'numar';
      else if ((answer || '').includes('/')) kind = defaults.kind === 'silabe' ? 'silabe' : 'propozitie';
    }
    try {
      return questionFields({ ...defaults, prompt, answer: ans, wrong: w, kind });
    } catch (ex) {
      throw new HttpError(400, `Rândul ${i + 1}: ${ex.message}`);
    }
  });
}

const rowOut = (r) => ({ ...r, wrong: JSON.parse(r.wrong || '[]') });

module.exports = { SUBJECTS, KINDS, LEVELS, questionFields, parseImport, rowOut };
