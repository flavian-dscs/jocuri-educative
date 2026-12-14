/*
 * Banca mare de întrebări: tabele de date (cuvinte, animale, județe, domnitori…) din care se formează
 * automat sute de întrebări diferite la fiecare materie. Fișierele banca-*.js adaugă generatoarele.
 *
 * Un generator: {id, subject, topic, grades, lectii, generate(grade, rng)}.
 * „lectii” leagă generatorul de lecțiile din lectii*.js: când învățătorul alege lecția,
 * exercițiile ei se amestecă cu cele generate aici.
 */
(function () {
  'use strict';

  const pick = (rng, list) => list[Math.floor(rng() * list.length)];
  const shuffle = (rng, list) => {
    const r = [...list];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  const range = (a, b, rng) => a + Math.floor(rng() * (b - a + 1));
  /** n elemente diferite, la întâmplare. */
  const sample = (rng, list, n) => shuffle(rng, list).slice(0, n);

  /** Exercițiu cu variante: corect + până la (variante-1) greșite, amestecate. */
  function ex(subject, topic, prompt, correct, wrongs, rng, extra = {}) {
    const corect = String(correct);
    const alte = shuffle(rng, [...new Set(wrongs.map(String).filter((w) => w && w !== corect))]).slice(0, (extra.variante || 4) - 1);
    const choices = shuffle(rng, [corect, ...alte]);
    const e = { subject, topic, prompt, choices, correctIndex: choices.indexOf(corect) };
    if (extra.visual) e.visual = extra.visual;
    if (extra.explicatie) e.explicatie = extra.explicatie;
    return e;
  }

  const generatoare = [];
  const ids = new Set();
  function gen(id, subject, topic, grades, fn, lectii = []) {
    if (ids.has(id)) throw new Error(`Generator dublat: ${id}`);
    ids.add(id);
    const g = {
      id,
      subject,
      topic,
      grades,
      lectii,
      generate(grade, rng) {
        const e = fn(rng, grade);
        e.subject = subject;
        e.gen = id; // din ce generator vine (ca să știm ce reparăm când cineva raportează întrebarea)
        e.topic = e.topic || topic;
        // lecția clasei (pentru raportul învățătorului: ce lecție le e grea elevilor)
        if (!e.lectie) e.lectie = lectii.find((l) => l.startsWith(`${grade}-`));
        if (!e.lectie) delete e.lectie;
        return e;
      },
    };
    generatoare.push(g);
    return g;
  }

  /**
   * „Care nu se potrivește?” din grupe: 3 elemente dintr-o grupă și unul din alta.
   * grupe: {numeGrupă: [elemente]} — un element să nu apară în două grupe.
   */
  function intrus(id, subject, topic, grades, grupe, lectii, { intrebare = 'Care nu se potrivește cu celelalte?', vizual } = {}) {
    const nume = Object.keys(grupe).filter((k) => grupe[k].length >= 3);
    return gen(
      id,
      subject,
      topic,
      grades,
      (rng) => {
        const a = pick(rng, nume);
        const b = pick(rng, Object.keys(grupe).filter((k) => k !== a));
        const trei = sample(rng, grupe[a], 3);
        const x = pick(rng, grupe[b]);
        return ex(subject, topic, intrebare, x, trei, rng, { visual: vizual, explicatie: `${trei.join(', ')}: ${a}. ${x}: ${b}.` });
      },
      lectii,
    );
  }

  /** „Din ce grupă face parte X?” */
  function grupa(id, subject, topic, grades, grupe, lectii, { intrebare = (x) => `Din ce grupă face parte „${x}”?`, eticheta = (g) => g } = {}) {
    const toate = Object.entries(grupe).flatMap(([g, l]) => l.map((x) => [x, g]));
    return gen(
      id,
      subject,
      topic,
      grades,
      (rng) => {
        const [x, g] = pick(rng, toate);
        return ex(subject, topic, intrebare(x), eticheta(g), Object.keys(grupe).map(eticheta), rng);
      },
      lectii,
    );
  }

  /**
   * „Unește coloana A cu coloana B”: alege 3–4 perechi [termen, definiție] dintr-o listă
   * (termenii și definițiile alese sunt toate diferite). Exercițiul are și o formă simplă cu
   * variante (pentru jocurile care nu pot afișa două coloane): „Ce se potrivește cu primul termen?”.
   * perechi: listă sau (grade, rng) => listă.
   */
  function potrivire(id, subject, topic, grades, perechi, lectii, { enunt = 'Unește fiecare termen cu definiția lui.', coloane = ['Termen', 'Definiție'], intrebare = (a) => `Ce se potrivește cu „${a}”?`, n, conflict = () => false } = {}) {
    return gen(
      id,
      subject,
      topic,
      grades,
      (rng, grade) => {
        const lista = typeof perechi === 'function' ? perechi(grade, rng) : perechi;
        // la recapitulare: doar 3 perechi
        const recap = window.JOCURI_MATERII?.config?.().nivel === 'recapitulare';
        const k = Math.min(recap ? 3 : n || (grade <= 1 ? 3 : 4), lista.length);
        const ales = [];
        const vA = new Set();
        const vB = new Set();
        for (const [a, b] of shuffle(rng, lista)) {
          if (ales.length >= k) break;
          if (vA.has(a) || vB.has(b) || ales.some((p) => conflict(p, [a, b]))) continue;
          vA.add(a);
          vB.add(b);
          ales.push([a, b]);
        }
        const [a0, b0] = ales[0];
        const gresite = [...ales.slice(1).map((p) => p[1]), ...shuffle(rng, lista.filter((p) => p[1] !== b0 && p[0] !== a0 && !conflict(p, [a0, b0]))).map((p) => p[1])];
        const e = ex(subject, topic, intrebare(a0), b0, [...new Set(gresite)], rng);
        e.potrivire = { enunt, coloane, perechi: ales };
        return e;
      },
      lectii,
    );
  }

  window.JOCURI_BANCA = {
    generatoare,
    u: { pick, shuffle, range, sample, ex, gen, intrus, grupa, potrivire },
    /** Tabele folosite de mai multe materii (ex. meseriile: civică și dezvoltare personală). */
    date: {},
    /** Generatoarele legate de o lecție. */
    pentruLectie: (id) => generatoare.filter((g) => g.lectii.includes(id)),
  };
})();
