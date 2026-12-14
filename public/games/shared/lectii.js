/*
 * Lecțiile din programa școlară pentru clasele I–IV, cu exerciții pentru fixarea fiecărei lecții.
 *
 * Exercițiile sunt scrise de noi, după temele din programa școlară (nu sunt copiate din manuale).
 * Învățătorul alege în platformă lecția (sau lecțiile) predată, iar jocurile folosesc doar
 * exercițiile din lecțiile alese.
 *
 * Cum adaugi o lecție: în fișierul materiei (lectii-*.js), într-un apel
 *   JOCURI_LECTII.adauga(materia, clasa, 'Unitatea', [
 *     ['id-scurt', 'Titlul lecției', [
 *       ['Întrebarea?', 'răspuns corect', 'greșit 1|greșit 2|greșit 3', 'emoji (opțional)', 'Explicație (opțional)'],
 *       ['@silabe', 'ma / ri / na', 'Explicație (opțional)'],      // reconstruiește cuvântul
 *       ['@ordine', 'Ana / are / mere / roșii.'],                     // ordonează propoziția
 *     ]],
 *   ]);
 * În locul listei poate fi o funcție (rng, recap, u) => exercițiu, pentru exerciții generate (ex. calcule).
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
  const num = (n) => (Math.abs(n) >= 10000 ? n.toLocaleString('ro-RO') : String(n));
  /** „5 mere”, „20 de mere”, „101 mere”: în română, după 20–99 (și multiplii lor) se pune „de”. */
  const de = (n, cuvant) => {
    const r = Math.abs(n) % 100;
    return `${num(n)} ${r >= 20 || (r === 0 && n !== 0) ? 'de ' : ''}${cuvant}`;
  };

  const NUME = {
    matematica: 'Matematică',
    romana: 'Limba română',
    explorare: 'Explorarea mediului',
    stiinte: 'Științe',
    istorie: 'Istorie',
    geografie: 'Geografie',
    civica: 'Educație civică',
    engleza: 'Limba engleză',
    dezvoltare: 'Dezvoltare personală',
    muzica: 'Muzică și mișcare',
    arte: 'Arte vizuale',
    rutiera: 'Educație rutieră',
    siguranta: 'Siguranță și prim ajutor',
    financiara: 'Educație financiară',
    ecologie: 'Educație ecologică',
    online: 'Siguranță online',
    cultura: 'Cultură generală',
    sah: 'Șah',
    traditii: 'Tradiții românești',
    sport: 'Sport și olimpism',
    franceza: 'Limba franceză',
    germana: 'Limba germană',
  };
  /** Materia din bancă (jocurile) în care intră exercițiile fiecărei materii din lecții. */
  const MATERIE_JOC = { explorare: 'stiinte' };

  /**
   * Un exercițiu cu variante. wrongs poate fi listă sau text cu „|”.
   * extra: {visual, explicatie, variante (câte variante în total)}
   */
  function exercitiu(subject, topic, prompt, correct, wrongs, rng, extra = {}) {
    const lista = (Array.isArray(wrongs) ? wrongs : String(wrongs || '').split('|')).map((w) => String(w).trim()).filter(Boolean);
    const corect = String(correct);
    const n = extra.variante || 4;
    const alte = shuffle(rng, [...new Set(lista.filter((w) => w !== corect))]).slice(0, n - 1);
    const choices = shuffle(rng, [corect, ...alte]);
    const ex = { subject, topic, prompt, choices, correctIndex: choices.indexOf(corect) };
    if (extra.visual) ex.visual = extra.visual;
    if (extra.explicatie) ex.explicatie = extra.explicatie;
    return ex;
  }

  /** Variante greșite apropiate de un număr (pentru calcule). */
  function aproape(n, rng, { pas = 1, min = 0 } = {}) {
    const c = [n + pas, n - pas, n + 2 * pas, n - 2 * pas, n + 10, n - 10, n + 1, n - 1].filter((x) => x >= min && x !== n);
    return shuffle(rng, [...new Set(c)]);
  }

  /** Exercițiu cu bucăți (silabe sau cuvinte) de pus în ordine. */
  function exercitiuPiese(subject, topic, tip, text, rng, explicatie) {
    const piese = text.split('/').map((x) => x.trim()).filter(Boolean);
    const lipire = tip === 'silabe' ? '' : ' ';
    const lipit = (p) => p.join(lipire);
    const corect = lipit(piese);
    const alte = new Set();
    for (let t = 0; t < 60 && alte.size < 3; t++) {
      const v = lipit(shuffle(rng, piese));
      if (v !== corect) alte.add(v);
    }
    const prompt =
      tip === 'silabe'
        ? `Formează cuvântul din silabele: ${shuffle(rng, piese).join(' – ')}`
        : `Ordonează cuvintele ca să obții o propoziție: ${shuffle(rng, piese).join(' · ')}`;
    const choices = shuffle(rng, [corect, ...alte]);
    const ex = { subject, topic, prompt, choices, correctIndex: choices.indexOf(corect), piese, lipire };
    if (explicatie) ex.explicatie = explicatie;
    return ex;
  }

  const lectii = [];
  const dupaId = new Map();

  function adauga(subject, grade, unitate, lista) {
    for (const [slug, titlu, continut] of lista) {
      const id = `${grade}-${subject}-${slug}`;
      if (dupaId.has(id)) throw new Error(`Lecție dublată: ${id}`);
      const l = { id, grade, subject, unitate, titlu };
      if (typeof continut === 'function') l.gen = continut;
      else l.items = continut;
      lectii.push(l);
      dupaId.set(id, l);
    }
  }

  // Ca să nu se repete aceeași întrebare: fiecare lecție își amestecă exercițiile ca pe un pachet de cărți.
  const pachete = new Map();
  function urmatorul(l, rng) {
    let p = pachete.get(l.id);
    if (!p || !p.length) {
      p = shuffle(rng, l.items.map((_, i) => i));
      pachete.set(l.id, p);
    }
    return l.items[p.pop()];
  }

  const u = { pick, shuffle, range, num, de, exercitiu, aproape, exercitiuPiese };

  /**
   * Un exercițiu din lecție. La recapitulare (ușor): numere mai mici și mai puține variante.
   * La avansat: mai des exerciții din banca mare, generate pentru clasa următoare (unde se poate).
   */
  function exercitiuDin(l, rng = Math.random, recap = false, avans = false) {
    const materie = MATERIE_JOC[l.subject] || l.subject;
    let ex;
    const legate = window.JOCURI_BANCA ? window.JOCURI_BANCA.pentruLectie(l.id) : [];
    if (!l.gen && legate.length && rng() < (avans ? 0.85 : 0.7)) {
      const g = legate[Math.floor(rng() * legate.length)];
      // clasa lecției (la avansat, cea următoare, dacă merge), sau cea mai apropiată pentru care merge generatorul
      const tinta = avans && g.grades.includes(l.grade + 1) ? l.grade + 1 : l.grade;
      const clasa = g.grades.includes(tinta) ? tinta : g.grades.reduce((a, b) => (Math.abs(b - tinta) < Math.abs(a - tinta) ? b : a));
      ex = g.generate(clasa, rng);
      if (recap && ex.choices.length > 3) {
        const corect = ex.choices[ex.correctIndex];
        const alte = ex.choices.filter((c) => c !== corect).slice(0, 2);
        ex.choices = shuffle(rng, [corect, ...alte]);
        ex.correctIndex = ex.choices.indexOf(corect);
      }
      if (recap && ex.potrivire) ex.potrivire.perechi = ex.potrivire.perechi.slice(0, 3);
      ex.subject = materie;
      ex.lectie = l.id;
      return ex;
    }
    if (l.gen) {
      ex = l.gen(rng, recap, u);
      ex.subject = materie;
      ex.topic = ex.topic || l.titlu;
    } else {
      const it = urmatorul(l, rng);
      if (it[0] === '@silabe' || it[0] === '@ordine') {
        ex = exercitiuPiese(materie, l.titlu, it[0] === '@silabe' ? 'silabe' : 'ordine', it[1], rng, it[2]);
      } else {
        const [prompt, corect, gresite, visual, explicatie] = it;
        ex = exercitiu(materie, l.titlu, prompt, corect, gresite, rng, { visual, explicatie, variante: recap ? 3 : 4 });
      }
    }
    ex.lectie = l.id;
    return ex;
  }

  window.JOCURI_LECTII = {
    nume: NUME,
    lectii,
    adauga,
    util: u,
    gaseste: (id) => dupaId.get(id),
    pentru: (grade, subject) => lectii.filter((l) => l.grade === grade && (!subject || l.subject === subject)),
    exercitiu: exercitiuDin,
    materieJoc: (s) => MATERIE_JOC[s] || s,
  };
})();
