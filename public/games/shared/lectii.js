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
    spaniola: 'Limba spaniolă',
    italiana: 'Limba italiană',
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
  // lecțiile din programă (drumul de acasă, clasele I–IV): au doar banca mare de întrebări (public/intrebari/<id>.json);
  // nu intră în `lectii` (jocurile și școala rămân pe catalogul de până acum), dar gaseste() le găsește
  const programa = new Map();
  function inregistreaza(lista) {
    for (const x of lista || []) if (x && x.id && !dupaId.has(x.id) && !programa.has(x.id)) programa.set(x.id, { ...x, doarBanca: true });
  }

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

  /** O lecție cu id-ul ei (ex. lecțiile animate CP: „cp-ziua”), nu construit din clasă, materie și slug. */
  function adaugaCuId(l) {
    if (!l || !l.id || dupaId.has(l.id)) return;
    lectii.push(l);
    dupaId.set(l.id, l);
  }

  // Ca să nu se repete aceeași întrebare: fiecare lecție își amestecă exercițiile ca pe un pachet de cărți.
  const pachete = new Map();


  const u = { pick, shuffle, range, num, de, exercitiu, aproape, exercitiuPiese };

  /**
   * Mai multe exerciții pentru o lecție care există deja (fișierele plus-*.js).
   * continut: listă de exerciții (ca în adauga) sau funcție (rng, recap, u) => exercițiu.
   * n: câte exerciții diferite dă, aproximativ, funcția (ca să o alegem la fel de des ca pe celelalte).
   */
  function extinde(id, continut, n = 30) {
    const l = dupaId.get(id);
    if (!l) throw new Error(`Lecția „${id}” nu există`);
    if (typeof continut === 'function') (l.plus = l.plus || []).push({ n, fn: continut });
    else if (l.items) l.items.push(...continut);
    else (l.extra = l.extra || []).push(...continut);
  }
  // ---- Șabloane pentru plus-*.js: din tabele scurte ies multe întrebări diferite. Fiecare întoarce [funcție, câte].
  const lista = (t) => (Array.isArray(t) ? t : String(t).split(';').map((r) => r.split('=').map((x) => x.trim())).filter((r) => r[0]));
  /** Alte variante din listă, diferite de cea corectă. */
  const altele = (rng, toate, corect, k = 3) => shuffle(rng, [...new Set(toate.filter((x) => x && x !== corect))]).slice(0, k);
  const LITERE_LIMBA = { engleza: 'abcdefghilmnoprstuwy', franceza: 'abcdeéèilmnoprstuv', germana: 'abcdefghiklmnoprstuwäöü', spaniola: 'abcdefghijlmnopqrstuvyzñáéíóú', italiana: 'abcdefghilmnopqrstuvzàèéìòù' };
  /** O scriere greșită, apropiată de cea corectă (literă dublată, lipsă sau schimbată). */
  function gresit(rng, w, alfabet) {
    const i = 1 + Math.floor(rng() * Math.max(1, w.length - 2));
    const c = rng();
    if (c < 0.3 && /[a-zäöüéèàìòùáíóúñ]/i.test(w[i])) return w.slice(0, i) + w[i] + w.slice(i);
    if (c < 0.55 && w.length > 3) return w.slice(0, i) + w.slice(i + 1);
    if (c < 0.75 && i < w.length - 1 && w[i] !== w[i + 1]) return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2);
    return w.slice(0, i) + pick(rng, alfabet.split('').filter((x) => x !== w[i])) + w.slice(i + 1);
  }
  const sablon = {
    /**
     * Vocabular pentru limbi străine: „cuvânt=traducere=emoji;…”. Cinci feluri de întrebări pentru fiecare cuvânt.
     * limba: 'engleza' | 'franceza' | 'germana' | 'spaniola' | 'italiana'.
     */
    vocab(text, limba) {
      const L = lista(text).map(([w, ro, e]) => ({ w, ro, e }));
      const nume = { engleza: 'engleză', franceza: 'franceză', germana: 'germană', spaniola: 'spaniolă', italiana: 'italiană' }[limba];
      const alfabet = LITERE_LIMBA[limba];
      // scrierea se verifică pe cuvântul fără articol (le chat → chat, die Katze → Katze, el gato → gato, lo zaino → zaino)
      for (const x of L) {
        const m = x.w.match(/^(le |la |les |l’|l'|der |die |das |the |a |an |el |los |las |il |lo |gli |i )?([\p{L}]{3,})$/u);
        if (m) [x.pre, x.baza] = [m[1] || '', m[2]];
      }
      const simple = L.filter((x) => x.baza);
      // variante greșite: doar cuvinte care nu au același înțeles sau aceeași formă
      const alt = (x) => L.filter((y) => y.w !== x.w && y.ro !== x.ro && (!x.e || y.e !== x.e));
      const forme = [
        [L, (x, rng) => exercitiu(limba, '', `Ce înseamnă „${x.w}”?`, x.ro, altele(rng, alt(x).map((y) => y.ro), x.ro), rng, { visual: x.e, explicatie: `„${x.w}” înseamnă „${x.ro}”.` })],
        [L, (x, rng) => exercitiu(limba, '', `Cum se spune în ${nume} „${x.ro}”?`, x.w, altele(rng, alt(x).map((y) => y.w), x.w), rng, { explicatie: `„${x.ro}” se spune „${x.w}”.` })],
        [L.filter((x) => x.e), (x, rng) => exercitiu(limba, '', `Ce cuvânt se potrivește cu imaginea? (în ${nume})`, x.w, altele(rng, alt(x).map((y) => y.w), x.w), rng, { visual: x.e, explicatie: `${x.e} = „${x.w}” (${x.ro}).` })],
        [simple, (x, rng) => {
          const v = new Set();
          for (let t = 0; t < 40 && v.size < 3; t++) { const g = gresit(rng, x.baza, alfabet); if (g.toLowerCase() !== x.baza.toLowerCase()) v.add(x.pre + g); }
          return exercitiu(limba, '', `Care este scrierea corectă pentru „${x.ro}”?`, x.w, [...v], rng, { visual: x.e });
        }],
        [simple, (x, rng) => {
          const b = x.baza;
          const i = 1 + Math.floor(rng() * (b.length - 2));
          const lit = b[i].toLowerCase();
          const alte = shuffle(rng, alfabet.split('').filter((c) => c !== lit)).slice(0, 3);
          return exercitiu(limba, '', `Ce literă lipsește? ${x.pre}${b.slice(0, i)}_${b.slice(i + 1)} („${x.ro}”)`, lit, alte, rng, { visual: x.e });
        }],
      ].filter((f) => f[0].length);
      const n = forme.reduce((a, f) => a + f[0].length, 0);
      return [(rng) => { let r = Math.floor(rng() * n); for (const [l, f] of forme) { if (r < l.length) return f(l[r], rng); r -= l.length; } }, n];
    },
    /**
     * Perechi „a=b=emoji;…”: întrebarea despre a are răspunsul b; dacă e dată și intrebareB, și invers.
     */
    perechi(text, intrebareA, intrebareB, materie = '') {
      const L = lista(text);
      const n = L.length * (intrebareB ? 2 : 1);
      return [(rng) => {
        // uneori: „Se potrivesc?” Da / Nu
        if (L.length > 2 && rng() < 0.25) {
          const [a, b] = pick(rng, L);
          const da = rng() < 0.5;
          const b2 = da ? b : pick(rng, L.filter((y) => y[1] !== b))[1];
          return exercitiu(materie, '', `${intrebareA(a)} — „${b2}”. Este corect?`, da ? 'Da' : 'Nu', [da ? 'Nu' : 'Da'], rng, { explicatie: `${a} — ${b}.` });
        }
        const k = Math.floor(rng() * n);
        const [a, b, e] = L[k % L.length];
        if (k < L.length) return exercitiu(materie, '', intrebareA(a), b, altele(rng, L.filter((x) => x[0] !== a).map((x) => x[1]), b), rng, { visual: e, explicatie: `${a} — ${b}.` });
        return exercitiu(materie, '', intrebareB(b), a, altele(rng, L.filter((x) => x[1] !== b).map((x) => x[0]), a), rng, { visual: e, explicatie: `${b} — ${a}.` });
      }, Math.round(n * 1.6)];
    },
    /**
     * Grupe {„eticheta”: „x;y;z”}: din ce grupă face parte, care dintre acestea este din grupă, care nu se potrivește.
     * opt: {din: (x) => întrebare, care: (g) => întrebare, intrus: true}
     */
    grupe(obj, opt = {}) {
      const G = Object.entries(obj).map(([g, t]) => [g, String(t).split(';').map((x) => x.trim()).filter(Boolean)]);
      const toate = G.flatMap(([g, l]) => l.map((x) => [x, g]));
      const din = opt.din || ((x) => `Unde se potrivește „${x}”?`);
      const care = opt.care || ((g) => `Care dintre acestea se potrivește cu „${g}”?`);
      const forme = [
        (rng, [x, g]) => exercitiu('', '', din(x), g, altele(rng, G.map((y) => y[0]), g), rng),
        (rng, [x, g]) => exercitiu('', '', care(g), x, altele(rng, toate.filter((y) => y[1] !== g).map((y) => y[0]), x), rng),
      ];
      if (opt.intrus !== false) forme.push((rng, [x, g]) => {
        const alte = G.filter((y) => y[0] !== g && y[1].length >= 3);
        if (!alte.length) return forme[0](rng, [x, g]);
        const [g2, l2] = pick(rng, alte);
        const trei = shuffle(rng, l2).slice(0, 3);
        return exercitiu('', '', opt.intrebareIntrus || 'Care nu se potrivește cu celelalte?', x, trei, rng, { explicatie: `${trei.join(', ')}: ${g2}. ${x}: ${g}.` });
      });
      // „Se potrivește?” Da / Nu
      if (G.length > 1) forme.push((rng, [x, g]) => {
        const da = rng() < 0.5;
        const g2 = da ? g : pick(rng, G.filter((y) => y[0] !== g))[0];
        return exercitiu('', '', opt.potrivire ? opt.potrivire(x, g2) : `Se potrivește „${x}” cu „${g2}”?`, da ? 'Da' : 'Nu', [da ? 'Nu' : 'Da'], rng, { explicatie: `„${x}”: ${g}.` });
      });
      return [(rng) => pick(rng, forme)(rng, pick(rng, toate)), toate.length * (forme.length + 1)];
    },
    /** Afirmații „Adevărat sau fals?”: [[afirmație, true/false, explicație?], …]. */
    adevarat(afirmatii) {
      return afirmatii.map(([a, da, e]) => [`Adevărat sau fals? ${a}`, da ? 'Adevărat' : 'Fals', da ? 'Fals' : 'Adevărat', '', e]);
    },
  };

  /** Câte exerciții diferite are lecția (aproximativ), fără banca mare. */
  const marime = (l) => (l.gen ? 60 : 0) + (l.items ? l.items.length : 0) + (l.extra ? l.extra.length : 0) + (l.plus || []).reduce((a, p) => a + p.n, 0);

  function dinLista(l, lista, cheie, rng, recap, materie) {
    let p = pachete.get(cheie);
    if (!p || !p.length) {
      p = shuffle(rng, lista.map((_, i) => i));
      pachete.set(cheie, p);
    }
    const it = lista[p.pop()];
    if (it[0] === '@silabe' || it[0] === '@ordine') return exercitiuPiese(materie, l.titlu, it[0] === '@silabe' ? 'silabe' : 'ordine', it[1], rng, it[2]);
    const [prompt, corect, gresite, visual, explicatie] = it;
    return exercitiu(materie, l.titlu, prompt, corect, gresite, rng, { visual, explicatie, variante: recap ? 3 : 4 });
  }

  /**
   * Un exercițiu din lecție. La recapitulare (ușor): numere mai mici și mai puține variante.
   * La avansat: mai des exerciții din banca mare, generate pentru clasa următoare (unde se poate).
   */
  function exercitiuDin(l, rng = Math.random, recap = false, avans = false) {
    const materie = MATERIE_JOC[l.subject] || l.subject;
    let ex;
    // lecție din programă: doar din banca ei (adusă înainte cu JOCURI_BANCA_LECTII.pregateste); null dacă nu e încă aici
    if (l.doarBanca) {
      const BL0 = window.JOCURI_BANCA_LECTII;
      const b = BL0 ? BL0.exercitiu(l.id, recap ? 'usor' : avans ? 'greu' : 'normal', rng, materie, l.titlu) : null;
      if (b) b.lectie = l.id;
      return b;
    }
    // banca mare a lecției din programă (public/intrebari/), când e adusă: jumătate din întrebări
    const BL = window.JOCURI_BANCA_LECTII;
    if (BL && !l.gen && rng() < 0.5) {
      const mare = BL.exercitiu(l.id, recap ? 'usor' : avans ? 'greu' : 'normal', rng, materie, l.titlu);
      if (mare) {
        mare.lectie = l.id;
        return mare;
      }
    }
    const legate = window.JOCURI_BANCA ? window.JOCURI_BANCA.pentruLectie(l.id) : [];
    // lecțiile cu multe exerciții proprii iau mai rar din banca mare
    const pBanca = marime(l) >= 100 ? (avans ? 0.5 : 0.3) : avans ? 0.85 : 0.7;
    if (!l.gen && legate.length && rng() < pBanca) {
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
    // sursele lecției, alese după câte exerciții dă fiecare
    const surse = [];
    if (l.gen) surse.push([60, () => l.gen(rng, recap, u)]);
    if (l.items && l.items.length) surse.push([l.items.length, () => dinLista(l, l.items, l.id, rng, recap, materie)]);
    if (l.extra && l.extra.length) surse.push([l.extra.length, () => dinLista(l, l.extra, l.id + '+', rng, recap, materie)]);
    for (const p of l.plus || []) surse.push([p.n, () => p.fn(rng, recap, u)]);
    let r = rng() * surse.reduce((a, s) => a + s[0], 0);
    let sursa = surse[surse.length - 1];
    for (const s of surse) if ((r -= s[0]) < 0) { sursa = s; break; }
    ex = sursa[1]();
    ex.subject = materie;
    ex.topic = ex.topic || l.titlu;
    if (recap && ex.choices.length > 3 && !ex.piese) {
      const corect = ex.choices[ex.correctIndex];
      ex.choices = shuffle(rng, [corect, ...ex.choices.filter((c) => c !== corect).slice(0, 2)]);
      ex.correctIndex = ex.choices.indexOf(corect);
    }
    ex.lectie = l.id;
    return ex;
  }

  window.JOCURI_LECTII = {
    nume: NUME,
    lectii,
    adauga,
    adaugaCuId,
    extinde,
    marime,
    sablon,
    util: u,
    gaseste: (id) => dupaId.get(id) || programa.get(id),
    inregistreaza,
    pentru: (grade, subject) => lectii.filter((l) => l.grade === grade && (!subject || l.subject === subject)),
    exercitiu: exercitiuDin,
    materieJoc: (s) => MATERIE_JOC[s] || s,
  };
})();
