/*
 * Banca mare de întrebări pe lecțiile din programă: public/intrebari/<lecție>.json, cu cel puțin 50 de întrebări
 * pe fiecare nivel (ușor, normal, greu). Nu se descarcă tot: indexul e mic, iar o lecție se aduce doar când e nevoie
 * de ea (lecțiile alese de învățător, câteva la întâmplare din clasa jocului și cele cerute pe parcurs).
 * Până sosește banca unei lecții, jocul folosește întrebările de până acum, deci nimic nu așteaptă după internet.
 */
(function () {
  'use strict';
  const W = typeof window !== 'undefined' ? window : globalThis;
  // pe server (server/catalog.js) fișierele se citesc direct de pe disc
  const DISC = typeof W.JOCURI_BANCA_LECTII_DISC === 'function' ? W.JOCURI_BANCA_LECTII_DISC : null;
  // online, cele două telefoane trebuie să aibă exact aceleași întrebări: acolo nu folosim băncile aduse pe parcurs
  const OPRIT = !DISC && typeof location !== 'undefined' && new URLSearchParams(location.search).get('mod') === 'online';
  const banci = new Map(); // lecția din programă → {usor, normal, greu}
  const inCurs = new Map();
  let index = null;
  let indexP = null;

  function cereIndex() {
    if (index) return Promise.resolve(index);
    if (DISC) {
      index = DISC('index') || { lectii: {}, leg: {} };
      return Promise.resolve(index);
    }
    if (!indexP) {
      indexP = fetch('/intrebari/index.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => (index = d && d.lectii ? d : { lectii: {}, leg: {} }))
        .catch(() => {
          indexP = null; // fără internet: mai încercăm data viitoare
          return null;
        });
    }
    return indexP;
  }

  // o lecție din programă care nu e în catalogul jocurilor (drumul de acasă I–IV): o facem cunoscută motorului
  function cunoscuta(id, d) {
    const L = W.JOCURI_LECTII;
    if (d && d.normal && L && L.inregistreaza) L.inregistreaza([{ id, grade: d.clasa, subject: d.materie, titlu: d.titlu, unitate: '' }]);
  }

  function cereBanca(id) {
    if (banci.has(id)) return Promise.resolve(banci.get(id));
    if (DISC) {
      const d = DISC(id);
      if (d) banci.set(id, d), cunoscuta(id, d);
      return Promise.resolve(d);
    }
    if (!inCurs.has(id)) {
      inCurs.set(
        id,
        fetch(`/intrebari/${encodeURIComponent(id)}.json`)
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (d && d.normal) banci.set(id, d), cunoscuta(id, d);
            inCurs.delete(id);
            return d;
          })
          .catch(() => {
            inCurs.delete(id);
            return null;
          }),
      );
    }
    return inCurs.get(id);
  }

  /** Lecțiile din programă cu bancă, legate de o lecție (din programă, animată sau din catalogul jocurilor). */
  function legate(id) {
    if (!index) return [];
    if (index.lectii[id]) return [id];
    return index.leg[id] || [];
  }

  /** Aduce băncile lecțiilor date (câte trei deodată, ca să nu sufoce o conexiune slabă). */
  async function pregateste(ids) {
    await cereIndex();
    const toate = [...new Set((ids || []).flatMap(legate))].filter((id) => !banci.has(id));
    for (let i = 0; i < toate.length; i += 3) await Promise.all(toate.slice(i, i + 3).map(cereBanca));
  }

  const clasePregatite = new Set();
  /** Pentru jocul liber al unei clase: câteva bănci la întâmplare (o singură dată pe clasă). */
  function pregatesteClasa(grade, cate = 6) {
    if (OPRIT || clasePregatite.has(grade)) return;
    clasePregatite.add(grade);
    cereIndex().then((ix) => {
      if (!ix) return clasePregatite.delete(grade);
      const ale = Object.keys(ix.lectii).filter((id) => ix.lectii[id][0] === grade && !banci.has(id));
      for (let i = ale.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ale[i], ale[j]] = [ale[j], ale[i]];
      }
      pregateste(ale.slice(0, cate));
    });
  }

  const amesteca = (rng, a) => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };

  function nivelJoc(subject) {
    const n = W.JOCURI_MATERII && W.JOCURI_MATERII.config ? W.JOCURI_MATERII.config(subject).nivel : 'normal';
    return n === 'recapitulare' ? 'usor' : n === 'avansat' ? 'greu' : 'normal';
  }

  /** O întrebare din banca unei lecții din programă (deja adusă), ca exercițiu de joc; null dacă banca nu e aici. */
  function dinBanca(progId, nivel, rng, subject, topic) {
    const b = banci.get(progId);
    const lista = b && (b[nivel] || b.normal);
    if (!lista || !lista.length) return null;
    const [prompt, corect, gresite, ajutor, imagine] = lista[Math.floor(rng() * lista.length)];
    const choices = amesteca(rng, [corect, ...gresite]);
    const ex = { subject, topic: topic || b.titlu, prompt, choices, correctIndex: choices.indexOf(corect), banca: progId };
    if (imagine) ex.visual = imagine;
    if (ajutor) ex.explicatie = ajutor;
    return ex;
  }

  /**
   * O întrebare pentru o lecție (oricare din cele legate de ea care e deja adusă). Dacă nicio bancă nu e încă aici,
   * o cere pentru data viitoare și întoarce null (jocul folosește atunci întrebările vechi).
   */
  function exercitiu(lectieId, nivel, rng = Math.random, subject, topic) {
    if (OPRIT) return null;
    const leg = legate(lectieId);
    if (!index) cereIndex();
    if (!leg.length) return null;
    if (DISC) leg.forEach(cereBanca); // pe server, pe loc
    const aici = leg.filter((id) => banci.has(id));
    if (aici.length < leg.length) pregateste(leg.filter((id) => !banci.has(id)));
    if (!aici.length) return null;
    const id = aici[Math.floor(rng() * aici.length)];
    return dinBanca(id, nivel || nivelJoc(subject || (index.lectii[id] || [])[1]), rng, subject || (index.lectii[id] || [])[1], topic);
  }

  /** Jocul liber al unei clase: câte un generator pe materie, din băncile aduse ale clasei. */
  const SUBIECTE = ['matematica', 'romana', 'stiinte', 'engleza', 'franceza', 'germana', 'spaniola', 'italiana', 'istorie', 'geografie', 'civica', 'dezvoltare', 'muzica', 'arte', 'sport'];
  const generatoare = SUBIECTE.map((subject) => ({
    id: `programa-${subject}`,
    subject,
    topic: 'Lecția',
    banca: true,
    get grades() {
      if (!index || OPRIT) return [];
      const g = new Set();
      for (const id of banci.keys()) {
        const l = index.lectii[id];
        if (l && l[1] === subject) g.add(l[0]);
      }
      return [...g];
    },
    generate(grade, rng) {
      const ale = [...banci.keys()].filter((id) => index.lectii[id] && index.lectii[id][0] === grade && index.lectii[id][1] === subject);
      return dinBanca(ale[Math.floor(rng() * ale.length)], nivelJoc(subject), rng, subject);
    },
  }));
  if (W.JOCURI_MATERII && Array.isArray(W.JOCURI_MATERII.generators)) W.JOCURI_MATERII.generators.push(...generatoare);

  W.JOCURI_BANCA_LECTII = { cereIndex, pregateste, pregatesteClasa, legate, exercitiu, dinBanca, generatoare, incarcate: () => banci.size };

  // lecțiile alese de învățător pentru joc: le aducem de la început
  try {
    const c = W.JOCURI_MATERII && W.JOCURI_MATERII.config ? W.JOCURI_MATERII.config() : null;
    if (c && c.lectii && c.lectii.length && !DISC) pregateste(c.lectii);
  } catch {}
})();
