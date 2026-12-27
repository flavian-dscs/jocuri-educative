/* 🚩 Raportează o întrebare greșită: fereastra comună tuturor jocurilor.
 * window.JocRaport.deschide(ex) deschide fereastra (pune jocul pe pauză prin JocPauza, dacă există);
 * window.JocRaport.buton(ex) dă butonul 🚩. Își aduce singur stilurile.
 */
(function () {
  'use strict';
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
    return e;
  }
  const CSS = `
.raporteaza { position: absolute; top: -4px; left: 0; border: 0; background: #fff1f0; border-radius: 50%; width: clamp(30px, 5vmin, 46px); height: clamp(30px, 5vmin, 46px); font-size: clamp(.8rem, 2.1vmin, 1.2rem); display: grid; place-items: center; box-shadow: 0 2px 0 #f3c9c5; z-index: 2; opacity: .75; cursor: pointer; }
.raporteaza:hover { opacity: 1; }
.raport-strat { position: fixed; inset: 0; z-index: 2147483000; background: rgba(15, 23, 42, .55); display: grid; place-items: center; padding: 16px; }
.rap-cutie { background: #fff; border-radius: 20px; padding: clamp(14px, 3vmin, 28px); width: min(640px, 100%); max-height: 100%; overflow: auto; box-shadow: 0 20px 50px rgba(0,0,0,.3); display: flex; flex-direction: column; gap: 12px; text-align: left; }
.rap-cutie h2 { margin: 0; font-size: clamp(1.2rem, 3.2vmin, 1.7rem); }
.rap-cutie { position: relative; }
.rap-x { position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: #f1f3f7; font-size: 1.2rem; cursor: pointer; }
.rap-cutie h2 { padding-right: 48px; }
.rap-intrebare { background: #f6f7fb; border-radius: 12px; padding: 10px 14px; font-weight: 700; }
.rap-corect { font-weight: 600; color: #475569; margin-top: 4px; }
.rap-motive { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px; }
.rap-motiv { border: 2px solid #d5dae3; background: #fff; border-radius: 12px; padding: 10px 12px; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
.rap-motiv.ales { border-color: #e11d48; background: #fff1f2; }
.rap-nota { font: inherit; border: 2px solid #d5dae3; border-radius: 12px; padding: 8px 10px; resize: vertical; }
.rap-eroare { color: #b91c1c; font-weight: 700; min-height: 0; }
.rap-eroare:empty { display: none; }
.rap-butoane { display: flex; justify-content: flex-end; gap: 10px; align-items: center; }
.rap-trimite { font-size: 1.2rem; padding: 10px 28px; }
.rap-trimite:disabled { opacity: .45; }
.rap-multumim { font-size: 1.15rem; font-weight: 700; margin: 0; }
.rap-cutie.rap-gata { animation: rap-gata 1.8s linear forwards; }
@keyframes rap-gata { 0%, 85% { opacity: 1; } 100% { opacity: 0; } }
.rap-cutie .btn-mic { border: 0; background: #f1f3f7; border-radius: 10px; padding: 8px 12px; font: inherit; font-weight: 700; cursor: pointer; }
.rap-cutie .btn-mare { border: 0; background: #1f9d5c; color: #fff; font: inherit; font-weight: 900; border-radius: 18px; box-shadow: 0 6px 0 #137a48; cursor: pointer; }
`;
  function stiluri() {
    if (document.getElementById('jocraport-css')) return;
    document.head.append(el('style', { id: 'jocraport-css' }, CSS));
  }

  const MOTIVE_RAPORT = [
    ['raspuns', '❌ Răspunsul marcat corect e greșit'],
    ['doua', '✌️ Mai multe variante sunt corecte'],
    ['scriere', '✏️ Greșeală de scriere'],
    ['neclar', '🤔 Întrebarea nu se înțelege'],
    ['imagine', '🖼️ Desenul nu se potrivește'],
    ['altceva', '💬 Altceva'],
  ];
  function dateRaport(ex) {
    const P = ex.potrivire;
    const sursa = (location.pathname.match(/\/games\/([^/]+)/)?.[1] || location.pathname).slice(0, 60);
    return {
      prompt: P ? `${P.enunt}` : ex.prompt,
      visual: ex.visual || null,
      choices: P ? P.perechi.map((x) => `${x[0]} – ${x[1]}`) : ex.choices,
      corect: P ? '(perechile de mai sus)' : ex.choices?.[ex.correctIndex],
      subject: ex.subject,
      topic: ex.topic,
      lectie: ex.lectie,
      gen: ex.gen,
      sursa,
    };
  }
  function deschideRaport(ex) {
    if (document.querySelector('.raport-strat')) return;
    stiluri();
    window.speechSynthesis?.cancel();
    const Pz = window.JocPauza;
    const pusPauza = Pz && !Pz.activ;
    if (pusPauza) Pz.pauza();
    let motiv = null;
    const nota = el('textarea', { class: 'rap-nota', rows: 2, maxlength: 500, placeholder: 'Scrie, dacă vrei, ce ar trebui să fie (nu e obligatoriu)' });
    const eroare = el('div', { class: 'rap-eroare' });
    const trimite = el('button', { class: 'btn-mare rap-trimite', type: 'button', disabled: true }, 'Trimite');
    const motive = MOTIVE_RAPORT.map(([k, t]) => {
      const b = el('button', { class: 'rap-motiv', type: 'button' }, t);
      b.onclick = () => {
        motiv = k;
        motive.forEach((x) => x.classList.toggle('ales', x === b));
        trimite.disabled = false;
      };
      return b;
    });
    const laTasta = (e) => e.key === 'Escape' && inchide();
    const inchide = () => {
      document.removeEventListener('keydown', laTasta);
      if (!strat.isConnected) return;
      strat.remove();
      if (pusPauza && Pz.activ) Pz.continua();
    };
    document.addEventListener('keydown', laTasta);
    const d = dateRaport(ex);
    const cutie = el(
      'div',
      { class: 'rap-cutie', role: 'dialog', 'aria-label': 'Raportează întrebarea' },
      el('button', { class: 'rap-x', type: 'button', 'aria-label': 'Închide', onclick: () => inchide() }, '✕'),
      el('h2', {}, '🚩 Ceva nu e în regulă la întrebare?'),
      el('div', { class: 'rap-intrebare' }, d.visual ? `${d.visual} ` : '', d.prompt, d.corect && !ex.potrivire ? el('div', { class: 'rap-corect' }, 'Răspunsul socotit corect: ', el('b', {}, d.corect)) : null),
      el('div', { class: 'rap-motive' }, motive),
      nota,
      eroare,
      el('div', { class: 'rap-butoane' }, el('button', { class: 'btn-mic', type: 'button', onclick: inchide }, 'Renunță'), trimite),
    );
    const strat = el('div', { class: 'raport-strat' }, cutie);
    strat.addEventListener('pointerdown', (e) => e.target === strat && inchide());
    trimite.onclick = async () => {
      trimite.disabled = true;
      eroare.textContent = '';
      try {
        const r = await fetch('/api/intrebari/raport', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...d, motiv, comentariu: nota.value }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || 'Nu am putut trimite.');
        cutie.replaceChildren(el('h2', {}, '💌 Mulțumim!'), el('p', { class: 'rap-multumim' }, 'Am primit raportarea. O verificăm și reparăm întrebarea.'));
        // jocul e pe pauză, iar pauza îngheață cronometrele: închidem fereastra la sfârșitul unei animații (sau la atingere)
        cutie.addEventListener('animationend', inchide, { once: true });
        cutie.classList.add('rap-gata');
        strat.addEventListener('pointerdown', inchide, { once: true });
      } catch (e) {
        eroare.textContent = navigator.onLine === false ? 'Nu e internet. Mai încearcă puțin mai târziu.' : e.message || 'Nu am putut trimite.';
        trimite.disabled = false;
      }
    };
    document.body.append(strat);
  }
  const buton = (ex) => {
    stiluri();
    return el('button', { class: 'raporteaza', type: 'button', title: 'Raportează o greșeală la această întrebare', 'aria-label': 'Raportează o greșeală la această întrebare', onpointerdown: (e) => (e.preventDefault(), e.stopPropagation(), deschideRaport(ex)) }, '🚩');
  };

  window.JocRaport = { deschide: deschideRaport, buton, stiluri };
})();
