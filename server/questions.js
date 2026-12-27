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
  rutiera: 'Educație rutieră',
  siguranta: 'Siguranță și prim ajutor',
  financiara: 'Educație financiară',
  ecologie: 'Educație ecologică',
  online: 'Siguranță online',
  cultura: 'Cultură generală',
  stiai: 'Știai că?',
  sah: 'Șah',
  traditii: 'Tradiții românești',
  sport: 'Sport și olimpism',
  franceza: 'Limba franceză',
  germana: 'Limba germană',
  spaniola: 'Limba spaniolă',
  italiana: 'Limba italiană',
};

const KINDS = {
  alegere: 'Variante de răspuns (A/B/C/D)',
  'adevarat-fals': 'Adevărat / Fals',
  numar: 'Răspuns cu număr',
  propozitie: 'Ordonează cuvintele în propoziție',
  silabe: 'Reconstruiește cuvântul din silabe',
  potrivire: 'Unește coloana A cu coloana B',
};
const LEVELS = { normal: 'Normal', recapitulare: 'Recapitulare (mai ușor)' };

/** Perechile „termen = definiție”, câte una pe rând (sau despărțite prin „|” la import). */
function pairs(text) {
  const rows = (Array.isArray(text) ? text : String(text || '').split(/\r?\n/)).map((x) => String(x).trim()).filter(Boolean);
  if (rows.length < 2 || rows.length > 8) throw new HttpError(400, 'Scrieți între 2 și 8 perechi, câte una pe rând, de forma: termen = definiție.');
  const out = rows.map((r, i) => {
    const k = r.indexOf('=');
    if (k < 0) throw new HttpError(400, `Perechea ${i + 1} nu are semnul „=” (scrie: termen = definiție).`);
    const a = r.slice(0, k).trim();
    const b = r.slice(k + 1).trim();
    if (!a || !b) throw new HttpError(400, `Perechea ${i + 1} trebuie să aibă ceva și înainte, și după „=”.`);
    if (a.length > 50 || b.length > 80) throw new HttpError(400, `Perechea ${i + 1} e prea lungă (termenul: cel mult 50 de caractere, definiția: cel mult 80).`);
    return [a, b];
  });
  const lower = (x) => x.toLowerCase();
  if (new Set(out.map((p) => lower(p[0]))).size !== out.length) throw new HttpError(400, 'Termenii din coloana A trebuie să fie diferiți.');
  if (new Set(out.map((p) => lower(p[1]))).size !== out.length) throw new HttpError(400, 'Definițiile din coloana B trebuie să fie diferite.');
  return out.map(([a, b]) => `${a} = ${b}`).join('\n');
}

const pieces = (s) => String(s || '').split('/').map((x) => x.trim()).filter(Boolean);

/** Lecția din programă (id din public/games/shared/lectii*.js), opțională. */
function lessonId(v) {
  if (v == null || v === '') return null;
  const s = String(v).trim();
  if (!/^[1-4]-[a-z]+-[a-z0-9-]{1,60}$/.test(s) && !/^cp-[a-z0-9-]{1,60}$/.test(s)) throw new HttpError(400, 'Lecția aleasă nu este validă.');
  return s;
}

/** Validează și normalizează o întrebare primită de la browser. */
function questionFields(b) {
  const kind = oneOf(b.kind, 'Tipul exercițiului', Object.keys(KINDS));
  const q = {
    grade: int(b.grade, 'Clasa', { min: 0, max: 4 }), // 0 = clasa pregătitoare (decizia lui Flavian, 26.12.2026)
    subject: oneOf(b.subject, 'Materia', Object.keys(SUBJECTS)),
    topic: str(b.topic, 'Tema', { required: false, max: 60 }),
    kind,
    prompt: str(b.prompt, 'Întrebarea', { required: !['propozitie', 'silabe', 'potrivire'].includes(kind), max: 220 }),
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
    if (!wrong.length) throw new HttpError(400, 'Scrieți cel puțin un răspuns greșit.');
    if (wrong.length > 3) throw new HttpError(400, 'Pot fi cel mult 3 răspunsuri greșite.');
    for (const w of wrong) if (w.length > 80) throw new HttpError(400, 'Un răspuns poate avea cel mult 80 de caractere.');
    if (new Set([q.answer, ...wrong].map((x) => x.toLowerCase())).size !== wrong.length + 1) throw new HttpError(400, 'Răspunsurile trebuie să fie diferite între ele.');
    q.wrong = wrong;
  } else if (kind === 'adevarat-fals') {
    q.answer = oneOf(b.answer, 'Răspunsul corect', ['Adevărat', 'Fals']);
  } else if (kind === 'numar') {
    // câmpul gol ar deveni 0 (Number('') === 0): un răspuns lipsă nu e „0”
    if (String(b.answer ?? '').trim() === '') throw new HttpError(400, 'Completați câmpul „Răspunsul corect (număr)”.');
    const n = int(String(b.answer ?? '').replace(/\s|\./g, ''), 'Răspunsul corect (număr)', { min: -1000000, max: 1000000 });
    q.answer = String(n);
  } else if (kind === 'potrivire') {
    q.answer = pairs(b.answer);
    if (!q.prompt) q.prompt = 'Unește fiecare termen cu definiția lui.';
  } else {
    const p = pieces(b.answer);
    if (p.length < 2 || p.length > 10) throw new HttpError(400, kind === 'silabe' ? 'Scrieți între 2 și 10 silabe, despărțite prin „/” (de exemplu: ma / ri / na).' : 'Scrieți între 2 și 10 bucăți, despărțite prin „/” (de exemplu: Ana / are / mere).');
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
 *   întrebare | termen = definiție | termen = definiție | …        → unește coloana A cu coloana B
 */
function parseImport(text, defaults) {
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) throw new HttpError(400, 'Lipiți cel puțin un rând.');
  if (lines.length > 200) throw new HttpError(400, 'Puteți importa cel mult 200 de întrebări odată.');
  return lines.map((line, i) => {
    const parts = line.split('|').map((x) => x.trim());
    const [prompt, answer, ...wrong] = parts;
    const w = wrong.filter(Boolean);
    let kind = 'alegere';
    let ans = answer;
    const deUnit = parts.slice(1).filter(Boolean);
    if (deUnit.length >= 2 && deUnit.every((x) => x.includes('='))) {
      try {
        return questionFields({ ...defaults, prompt, answer: deUnit, kind: 'potrivire' });
      } catch (ex) {
        throw new HttpError(400, `Rândul ${i + 1}: ${ex.message}`);
      }
    }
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
