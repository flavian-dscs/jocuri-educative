/* Motorul comun al jocurilor copilăriei (Șotron, Elasticul, Fazan, Rațele și vânătorii, X și 0).
 *
 * Se încarcă după materii.js și intrebari.js. Un joc se declară așa:
 *
 *   Joc.porneste({
 *     id: 'sotron', titlu: 'Șotron', icon: '🪨',
 *     descriere: 'o propoziție', reguli: ['...', '...'],
 *     ecran: 'impartit' | 'comun',      // fiecare pe jumătatea lui sau pe rând, pe același ecran
 *     meci(ctx) { ...; return () => curatenie }
 *   });
 *
 * ctx = { zona, stanga, dreapta, intrebare(side), raspunsuri(ex, opts), sfarsit({winner, scores, mesaj}), el, sunet, dupa, interval }
 * La finalul fiecărui duel, motorul trimite platformei {type:'jocuri:duel', players, winner, scores}.
 */
(function () {
  'use strict';
  const Q = window.JOCURI_INTREBARI;
  const MAT = window.JOCURI_MATERII || {};
  const KEY = 'jocuri:setari';
  const CLASE = { 1: 'Clasa I', 2: 'Clasa a II-a', 3: 'Clasa a III-a', 4: 'Clasa a IV-a' };
  const SIDES = ['left', 'right'];

  // ---------- utilitare DOM ----------
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'value') e.value = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k in e && typeof v !== 'string') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return e;
  }
  const shuffle = (a) => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  // ---------- sunet ----------
  let ac = null;
  let sunetPornit = localStorage.getItem('jocuri:sunet') !== '0';
  function ton(f, start = 0, len = 0.15, type = 'sine', vol = 0.15) {
    if (!sunetPornit) return;
    try {
      ac ??= new AudioContext();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + start;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + len + 0.02);
    } catch {}
  }
  const sunet = {
    ok: () => (ton(660, 0, 0.12, 'triangle'), ton(880, 0.1, 0.2, 'triangle')),
    gresit: () => ton(170, 0, 0.3, 'square', 0.07),
    tic: () => ton(1000, 0, 0.05, 'sine', 0.05),
    pas: () => ton(520, 0, 0.08, 'triangle', 0.1),
    pac: () => (ton(120, 0, 0.12, 'sawtooth', 0.12), ton(80, 0.05, 0.15, 'square', 0.06)),
    start: () => ton(990, 0, 0.35, 'triangle'),
    victorie: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.14, 0.3, 'triangle')),
  };

  // ---------- tastatură (opțional, pentru cine nu are tablă interactivă) ----------
  const taste = new Map();
  window.addEventListener('keydown', (e) => {
    if (e.target.matches?.('input, textarea')) return;
    const f = taste.get(e.key);
    if (f) (e.preventDefault(), f());
  });

  // ---------- setări ----------
  function citeste() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    } catch {
      return {};
    }
  }
  function normalizeaza(s) {
    const grade = [1, 2, 3, 4].includes(Number(s.grade)) ? Number(s.grade) : 2;
    const disp = Q.disponibile(grade);
    let subjects = (Array.isArray(s.subjects) ? s.subjects : []).filter((x) => disp.includes(x));
    if (!subjects.length) subjects = disp.slice(0, 2);
    const team = (t, nume) => ({
      name: String(t?.name || nume).slice(0, 24),
      players: (Array.isArray(t?.players) ? t.players : []).map((p) => String(p).trim()).filter(Boolean).slice(0, 40),
    });
    return { ...s, grade, subjects, teams: { left: team(s.teams?.left, 'Echipa Roșie'), right: team(s.teams?.right, 'Echipa Albastră') } };
  }

  // ---------- întrebări și răspunsuri ----------
  const clsMarime = (t) => MAT.answerClass?.(t) ?? '';
  const promptLung = (p) => (p.length > 70 ? 'lung' : p.length > 40 ? 'mediu' : '');

  /**
   * „Unește coloana A cu coloana B”: ex.potrivire = {enunt, coloane:[A, B], perechi:[[a, b], …]}.
   * Termenul evidențiat din stânga se leagă de definiția apăsată în dreapta (sau tasta ei).
   * Răspunsul e corect dacă toate perechile au fost legate fără nicio greșeală.
   */
  function potrivire(ex, opts = {}) {
    const P = ex.potrivire;
    const n = P.perechi.length;
    let ordine = shuffle([...Array(n).keys()]);
    if (n > 1 && ordine.every((x, i) => x === i)) ordine = [...ordine.slice(1), ordine[0]];
    const legat = Array(n).fill(false);
    let activ = 0;
    let greseli = 0;
    let gata = false;
    let culoare = 0;
    const butA = P.perechi.map(([a], i) => el('button', { class: 'pot-a', onpointerdown: (e) => (e.preventDefault(), alegeA(i)) }, a));
    const butB = ordine.map((i, j) =>
      el('button', { class: `pot-b ${clsMarime(P.perechi[i][1])}`, onpointerdown: (e) => (e.preventDefault(), alegeB(j)) }, opts.taste?.[j] ? el('span', { class: 'tasta' }, opts.taste[j]) : null, P.perechi[i][1]),
    );
    const tasteFolosite = [];
    (opts.taste || []).forEach((k, j) => {
      if (j < n) {
        taste.set(k, () => alegeB(j));
        tasteFolosite.push(k);
      }
    });
    const elibereaza = () => tasteFolosite.forEach((k) => taste.delete(k));
    const evidentiaza = () => butA.forEach((b, i) => b.classList.toggle('activ', i === activ && !gata));
    function alegeA(i) {
      if (gata || legat[i] || nod.classList.contains('blocat')) return;
      activ = i;
      evidentiaza();
    }
    function leaga(i, j) {
      legat[i] = true;
      const c = `p${culoare++ % 6}`;
      butA[i].classList.add('legat', c);
      butB[j].classList.add('legat', c);
      const nr = el('span', { class: 'pot-nr' }, String(culoare));
      butA[i].prepend(nr);
      butB[j].prepend(nr.cloneNode(true));
    }
    function alegeB(j) {
      if (gata || nod.classList.contains('blocat') || butB[j].classList.contains('legat')) return;
      if (ordine[j] === activ) {
        leaga(activ, j);
        ton(740, 0, 0.09, 'triangle');
      } else {
        greseli++;
        butB[j].classList.remove('gresit');
        void butB[j].offsetWidth;
        butB[j].classList.add('gresit');
        setTimeout(() => butB[j].classList.remove('gresit'), 600);
        ton(220, 0, 0.12, 'square', 0.06);
      }
      const ramase = legat.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
      // ultima pereche se leagă singură
      if (ramase.length === 1) leaga(ramase[0], ordine.indexOf(ramase[0]));
      if (legat.every(Boolean)) return termina(greseli === 0);
      activ = ramase[0];
      evidentiaza();
    }
    function termina(corect) {
      if (gata) return;
      gata = true;
      elibereaza();
      evidentiaza();
      nod.classList.add('raspuns-dat');
      const expl = ex.explicatie || (!corect && greseli ? `Ai avut ${greseli === 1 ? 'o greșeală' : `${greseli} greșeli`}. Uită-te la perechile corecte!` : null);
      if (expl && !opts.faraExplicatie) nod.append(el('div', { class: 'explicatie' }, '💡 ', expl));
      opts.onRaspuns?.(corect, corect ? ex.correctIndex : -1);
    }
    const nod = el(
      'div',
      { class: 'intrebare potrivire' },
      el('div', { class: 'materie' }, [Q.nume[ex.subject], ex.topic].filter((x, i, a) => x && a.indexOf(x) === i).join(' · ')),
      el('div', { class: `enunt ${promptLung(P.enunt)}` }, '🔗 ', P.enunt),
      el(
        'div',
        { class: 'pot-coloane' },
        el('div', { class: 'pot-col' }, el('div', { class: 'pot-titlu' }, P.coloane?.[0] || 'A'), butA),
        el('div', { class: 'pot-col' }, el('div', { class: 'pot-titlu' }, P.coloane?.[1] || 'B'), butB),
      ),
    );
    nod.ex = ex;
    nod.expira = () => {
      if (gata) return;
      for (let i = 0; i < n; i++) if (!legat[i]) leaga(i, ordine.indexOf(i));
      termina(false);
    };
    nod.elibereaza = elibereaza;
    evidentiaza();
    return nod;
  }

  /** Afișează o întrebare cu variante. opts: {onRaspuns(corect, index), taste:['1','2','3','4'], blocat, simplu} */
  function raspunsuri(ex, opts = {}) {
    if (ex.potrivire && !opts.simplu) return potrivire(ex, opts);
    let gata = false;
    const butoane = ex.choices.map((c, i) =>
      el('button', { class: `varianta ${clsMarime(c)}`, onpointerdown: (e) => (e.preventDefault(), alege(i)) }, opts.taste ? el('span', { class: 'tasta' }, opts.taste[i]) : null, c),
    );
    const tasteFolosite = [];
    (opts.taste || []).forEach((k, i) => {
      if (i < butoane.length) {
        taste.set(k, () => alege(i));
        tasteFolosite.push(k);
      }
    });
    function elibereaza() {
      for (const k of tasteFolosite) taste.delete(k);
    }
    function alege(i) {
      if (gata || nod.classList.contains('blocat')) return;
      gata = true;
      elibereaza();
      const corect = i === ex.correctIndex;
      butoane[ex.correctIndex].classList.add('corect');
      if (!corect && i >= 0) butoane[i].classList.add('gresit');
      nod.classList.add('raspuns-dat');
      // explicația profesorului; la recapitulare, și răspunsul corect când elevul greșește
      const recap = MAT.config?.().nivel === 'recapitulare';
      const expl = ex.explicatie || (recap && !corect ? `Răspunsul corect: ${ex.choices[ex.correctIndex]}` : null);
      if (expl && !opts.faraExplicatie) nod.append(el('div', { class: 'explicatie' }, '💡 ', expl));
      opts.onRaspuns?.(corect, i);
    }
    const nod = el(
      'div',
      { class: 'intrebare' },
      el('div', { class: 'materie' }, [Q.nume[ex.subject], ex.topic].filter((x, i, a) => x && a.indexOf(x) === i).join(' · ')),
      ex.visual ? el('div', { class: 'vizual' }, ex.visual) : null,
      el('div', { class: `enunt ${promptLung(ex.prompt)}` }, ex.prompt),
      el('div', { class: `variante n${butoane.length}` }, butoane),
    );
    nod.ex = ex;
    nod.expira = () => alege(-1); // timpul a expirat: arată răspunsul corect
    nod.elibereaza = elibereaza;
    return nod;
  }

  // ---------- aplicația ----------
  function porneste(joc) {
    document.title = `${joc.titlu} – Jocuri educative`;
    const root = document.getElementById('app');
    let setari = normalizeaza(citeste());
    const salveaza = () => localStorage.setItem(KEY, JSON.stringify(setari));
    const ordine = { left: 0, right: 0 };
    const victorii = { left: 0, right: 0 };
    const istoric = [];
    let curata = null;
    let timere = [];

    function opresteTot() {
      try {
        curata?.();
      } catch {}
      curata = null;
      timere.forEach((t) => (clearTimeout(t), clearInterval(t)));
      timere = [];
      taste.clear();
    }

    function bara(extra) {
      const btnSunet = el('button', { class: 'btn-mic', title: 'Sunet', onclick: () => ((sunetPornit = !sunetPornit), localStorage.setItem('jocuri:sunet', sunetPornit ? '1' : '0'), (btnSunet.textContent = sunetPornit ? '🔊' : '🔇')) }, sunetPornit ? '🔊' : '🔇');
      const btnEcran = el('button', { class: 'btn-mic', title: 'Ecran complet', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()) }, '⛶');
      return el('header', { class: 'bara' }, el('div', { class: 'titlu' }, `${joc.icon} ${joc.titlu}`), el('div', { class: 'bara-dreapta' }, extra, btnSunet, btnEcran));
    }

    function arata(...noduri) {
      opresteTot();
      root.replaceChildren(...noduri);
    }

    const jucatori = (side) => {
      const t = setari.teams[side];
      return t.players.length ? t.players : [side === 'left' ? 'Jucătorul 1' : 'Jucătorul 2'];
    };
    const urmatorul = (side) => jucatori(side)[ordine[side] % jucatori(side).length];

    // ---- ecranul de setări ----
    function ecranSetari() {
      const pastile = el('div', { class: 'pastile' });
      const clase = el('div', { class: 'pastile' });
      const desenClase = () =>
        clase.replaceChildren(
          ...[1, 2, 3, 4].map((g) =>
            el('button', { class: `pastila ${setari.grade === g ? 'activ' : ''}`, onclick: () => ((setari = normalizeaza({ ...setari, grade: g })), desenClase(), desenMaterii()) }, CLASE[g]),
          ),
        );
      const desenMaterii = () =>
        pastile.replaceChildren(
          ...Q.disponibile(setari.grade).map((m) =>
            el(
              'button',
              {
                class: `pastila ${setari.subjects.includes(m) ? 'activ' : ''}`,
                onclick: () => {
                  const s = setari.subjects.includes(m) ? setari.subjects.filter((x) => x !== m) : [...setari.subjects, m];
                  if (s.length) setari.subjects = s;
                  desenMaterii();
                },
              },
              Q.nume[m],
            ),
          ),
        );
      desenClase();
      desenMaterii();
      const echipa = (side) => {
        const t = setari.teams[side];
        return el(
          'div',
          { class: `echipa ${side}` },
          el('input', { value: t.name, maxlength: 24, oninput: (e) => (t.name = e.target.value) }),
          el('textarea', {
            rows: 6,
            placeholder: 'Câte un jucător pe rând\n(opțional)',
            value: t.players.join('\n'),
            oninput: (e) => (t.players = e.target.value.split('\n').map((x) => x.trim()).filter(Boolean)),
          }),
        );
      };
      arata(
        bara(),
        el(
          'main',
          { class: 'setari' },
          el('div', { class: 'erou' }, el('div', { class: 'icon-mare' }, joc.icon), el('h1', {}, joc.titlu), el('p', {}, joc.descriere)),
          el('section', { class: 'card reguli' }, el('h2', {}, 'Cum se joacă'), el('ul', {}, joc.reguli.map((r) => el('li', {}, r)))),
          el('section', { class: 'card' }, el('h2', {}, 'Clasa'), clase, el('h2', {}, 'Materii'), pastile),
          joc.mod === 'clasa' ? null : el('section', { class: 'card' }, el('h2', {}, 'Echipele'), el('div', { class: 'echipe' }, echipa('left'), echipa('right'))),
          el('button', { class: 'btn-mare', onclick: () => (salveaza(), joc.mod === 'clasa' ? ecranMeci() : ecranLobby()) }, '▶ Începe jocul'),
        ),
      );
    }

    // ---- cine urmează ----
    function ecranLobby() {
      const alegere = (side) => {
        const lista = jucatori(side);
        return el(
          'div',
          { class: `lobby-jucator ${side}` },
          el('div', { class: 'echipa-nume' }, setari.teams[side].name),
          el('div', { class: 'victorii' }, String(victorii[side])),
          el('div', { class: 'cine' }, urmatorul(side)),
          lista.length > 1
            ? el(
                'select',
                { onchange: (e) => ((ordine[side] = Number(e.target.value)), ecranLobby()) },
                lista.map((p, i) => el('option', { value: i, selected: i === ordine[side] % lista.length }, p)),
              )
            : null,
        );
      };
      arata(
        bara(el('button', { class: 'btn-mic', onclick: ecranSetari }, '⚙ Setări')),
        el(
          'main',
          { class: 'lobby' },
          el('p', { class: 'muted' }, `${CLASE[setari.grade]} · ${setari.subjects.map((s) => Q.nume[s]).join(', ')}`),
          el('div', { class: 'fata-in-fata' }, alegere('left'), el('div', { class: 'vs' }, '🆚'), alegere('right')),
          el('button', { class: 'btn-mare', onclick: ecranMeci }, '▶ Pornește duelul'),
          istoric.length
            ? el(
                'section',
                { class: 'card istoric' },
                el('h2', {}, 'Dueluri jucate'),
                el('ol', {}, istoric.map((r) => el('li', {}, r))),
              )
            : null,
        ),
      );
    }

    // ---- meciul ----
    function ecranMeci() {
      const nume = { left: urmatorul('left'), right: urmatorul('right') };
      const generatoare = { left: Q.pentru(setari.grade, setari.subjects), right: Q.pentru(setari.grade, setari.subjects) };
      const comun = Q.pentru(setari.grade, setari.subjects);
      const zona = el('main', { class: `meci ${joc.ecran === 'comun' ? 'comun' : 'impartit'}` });
      // la recapitulare, elevii au mai mult timp de gândire și de citit explicațiile
      const factor = MAT.config?.().nivel === 'recapitulare' ? 1.5 : 1;
      let terminat = false;
      arata(
        bara(joc.mod === 'clasa' ? el('button', { class: 'btn-mic', onclick: () => ctx.sfarsit({ runde: ctx.rundeJucate || 0 }) }, '🏁 Încheie jocul') : el('button', { class: 'btn-mic', onclick: () => confirm('Oprești duelul? Rezultatul nu se va salva.') && ecranLobby() }, '✖ Oprește duelul')),
        zona,
      );
      const ctx = {
        zona,
        setari,
        el,
        sunet,
        shuffle,
        stanga: { side: 'left', nume: nume.left, echipa: setari.teams.left.name },
        dreapta: { side: 'right', nume: nume.right, echipa: setari.teams.right.name },
        jucator: (side) => (side === 'left' ? ctx.stanga : ctx.dreapta),
        intrebare: (side) => (side ? generatoare[side] : comun).next(),
        raspunsuri,
        tasteFor: (side) => (side === 'right' ? ['7', '8', '9', '0'] : ['1', '2', '3', '4']),
        factor,
        // exercițiile de potrivire primesc de două ori mai mult timp
        timp: (sec, ex) => sec * factor * (ex?.potrivire ? 2 : 1),
        dupa: (ms, f, ex) => (timere.push(setTimeout(() => !terminat && f(), ms * factor * (ex?.potrivire ? 2 : 1))), timere.at(-1)),
        interval: (ms, f) => (timere.push(setInterval(() => !terminat && f(), ms)), timere.at(-1)),
        sfarsit(r) {
          if (terminat) return;
          terminat = true;
          joc.mod === 'clasa' ? rezultatClasa(r) : rezultat(nume, r);
        },
      };
      curata = joc.meci(ctx) || null;
    }

    // joc cu toată clasa: nu există câștigători, toți elevii prezenți primesc recompensa de participare
    function rezultatClasa({ runde = 0, mesaj }) {
      try {
        if (window.parent !== window && runde > 0) window.parent.postMessage({ type: 'jocuri:clasa', game: joc.id, rounds: runde }, location.origin);
      } catch {}
      if (runde > 0) sunet.victorie();
      const overlay = el(
        'div',
        { class: 'rezultat' },
        el(
          'div',
          { class: 'rezultat-card' },
          el('div', { class: 'icon-mare' }, '🎉'),
          el('h1', {}, runde > 0 ? 'Bravo, clasă!' : 'Joc oprit'),
          el('p', {}, mesaj || (runde === 1 ? 'Ați jucat o rundă.' : `Ați jucat ${runde} runde.`)),
          el('div', { style: { display: 'flex', gap: '10px' } }, el('button', { class: 'btn-mare', onclick: ecranMeci }, 'Încă o dată ▶'), el('button', { class: 'btn-mic', onclick: ecranSetari }, '⚙ Setări')),
        ),
      );
      opresteTot();
      root.append(overlay);
      if (runde > 0) confetti(overlay);
    }

    function rezultat(nume, { winner, scores, mesaj }) {
      const w = SIDES.includes(winner) ? winner : 'egal';
      const sc = { left: Math.max(0, Math.round(scores?.left || 0)), right: Math.max(0, Math.round(scores?.right || 0)) };
      if (w !== 'egal') victorii[w]++;
      for (const s of SIDES) ordine[s]++;
      istoric.unshift(`${nume.left} (${sc.left}) – ${nume.right} (${sc.right}) · ${w === 'egal' ? 'egalitate' : `a câștigat ${nume[w]}`}`);
      try {
        if (window.parent !== window) window.parent.postMessage({ type: 'jocuri:duel', game: joc.id, players: nume, winner: w, scores: sc }, location.origin);
      } catch {}
      w === 'egal' ? sunet.pas() : sunet.victorie();
      const overlay = el(
        'div',
        { class: 'rezultat' },
        el(
          'div',
          { class: `rezultat-card ${w}` },
          el('div', { class: 'icon-mare' }, w === 'egal' ? '🤝' : '🏆'),
          el('h1', {}, w === 'egal' ? 'Egalitate!' : `A câștigat ${nume[w]}!`),
          mesaj ? el('p', {}, mesaj) : null,
          el('div', { class: 'scoruri' }, SIDES.map((s) => el('div', { class: `scor ${s}` }, el('b', {}, nume[s]), el('span', {}, sc[s] === 1 ? '1 corect' : `${sc[s]} corecte`)))),
          el('button', { class: 'btn-mare', onclick: ecranLobby }, 'Următorul duel ▶'),
        ),
      );
      opresteTot();
      root.append(overlay);
      if (w !== 'egal') confetti(overlay);
    }

    ecranSetari();
  }

  function confetti(parinte) {
    const culori = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#a855f7'];
    for (let i = 0; i < 60; i++) {
      parinte.append(
        el('i', {
          class: 'confetti',
          style: {
            left: `${Math.random() * 100}%`,
            background: culori[i % culori.length],
            animationDelay: `${Math.random() * 0.8}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          },
        }),
      );
    }
  }

  window.Joc = { porneste, el, sunet, raspunsuri, shuffle, ton };
})();
