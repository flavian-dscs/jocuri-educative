// „Atelierul de pictură”: în pauze, 1, 2 sau 3 copii pictează în același timp pe tablă, fiecare în colțul lui,
// cu acuarele (degetul e pensula). La „Am terminat”, pictura se salvează în galeria elevului
// și, dacă vrea învățătorul, pleacă la părinți, în aplicația familiei.
import { api } from '../api.js';
import { filtreazaSarbatori } from '../sarbatori.js';
import { h, pageHead, toast, modal, confirmModal, alCui } from '../ui.js';
import { sunet, confetti } from '../sunete.js';

let incarcat = null;
/** Pensula și desenele sunt într-un fișier comun cu jocurile. */
function acuarela() {
  if (window.Acuarela) return Promise.resolve(window.Acuarela);
  incarcat ||= new Promise((ok, nu) => {
    const s = document.createElement('script');
    s.src = '/games/shared/acuarela.js';
    s.onload = () => ok(window.Acuarela);
    s.onerror = () => nu(new Error('Nu am putut încărca acuarelele.'));
    document.head.append(s);
  });
  return incarcat;
}
const FOAIE = { id: 'liber', nume: 'Foaie albă', icon: '📄', piese: [], linii: [] };
const numeElev = (s) => `${s.first_name}${s.last_name ? ' ' + s.last_name[0] + '.' : ''}`;

export async function atelierPagina({ params }) {
  // pensula (36 KB) nu ține pe loc prima pagină: desenele de colorat apar când sosește, iar „Începem” o așteaptă
  const vineA = acuarela();
  vineA.catch(() => {});
  const d = await api.get(`/classes/${params.id}`);
  let A = window.Acuarela || null;
  const c = d.class;
  const elevi = [...d.students].sort((a, b) => a.first_name.localeCompare(b.first_name, 'ro'));
  // 🕯️ fără modelele despre sărbătorile religioase (Oul de Paște), dacă școala le-a oprit
  const modeleScoala = () => filtreazaSarbatori(A.inOrdine(), (x) => [x.nume]);
  let sezon = new Set(A ? A.deSezon() : []); // desenele potrivite lunii: primele, cu „✨ Acum”
  let cati = 2;
  let laParinti = true;

  const alegeri = h('div', { class: 'at-cati' });
  const deseneaza = () =>
    alegeri.replaceChildren(
      ...[1, 2, 3].map((n) =>
        h('button', { class: `at-cati-btn ${n === cati ? 'ales' : ''}`, onclick: () => ((cati = n), deseneaza()) },
          h('div', { class: 'at-cati-desen' }, Array.from({ length: n }, () => h('i'))),
          h('b', {}, n === 1 ? '1 copil' : `${n} copii`),
          h('small', {}, n === 1 ? 'tot ecranul' : `ecranul împărțit în ${n}`)),
      ),
    );
  deseneaza();
  const bifa = h('input', { type: 'checkbox', checked: true, onchange: (e) => (laParinti = e.target.checked) });

  const mostre = h('div', { class: 'at-mostre' }, h('p', { class: 'muted' }, 'Se încarcă desenele…'));
  const umpleMostre = () => mostre.replaceChildren(...modeleScoala().map((x) => h('figure', { class: sezon.has(x) ? 'sezon' : '' }, A.miniatura(x, { marime: 120, pictat: true }), h('figcaption', {}, `${x.icon} ${x.nume}`), sezon.has(x) ? h('span', { class: 'at-acum' }, '✨ Acum') : null)));
  if (A) umpleMostre();
  else vineA.then((x) => ((A = x), (sezon = new Set(A.deSezon())), umpleMostre())).catch((ex) => mostre.replaceChildren(h('p', { class: 'form-error' }, ex.message)));
  const pagina = h('div', { class: 'atelier-pagina' },
    pageHead('🎨 Atelierul de pictură', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Atelierul de pictură' }],
      sub: 'Pentru pauze: copiii pictează cu degetul, cu acuarele, pe un desen ales de ei. Picturile se salvează în galeria fiecărui elev.',
      actions: [h('a', { class: 'btn', href: `/clasa/${c.id}/galerie?expozitie`, 'data-link': '' }, '✨ Expoziția clasei'), h('a', { class: 'btn', href: `/clasa/${c.id}/galerie`, 'data-link': '' }, '🖼️ Galeria clasei')],
    }),
    h('section', { class: 'card at-start' },
      h('h2', {}, 'Câți copii pictează odată?'),
      alegeri,
      h('label', { class: 'at-bifa' }, bifa, ' Trimite picturile și părinților (în aplicația familiei), când copilul apasă „Am terminat”'),
      h('button', { class: 'btn btn-primary btn-lg', onclick: () => porneste() }, '🎨 Începem să pictăm'),
      h('p', { class: 'muted' }, 'Sfat: pe tablă, apăsați „Ecran întreg”. Fiecare copil își alege numele și desenul în colțul lui, apoi pictează cu degetul. „🖍️ Pensula cuminte” nu iese din contur.')),
    h('section', { class: 'card' }, h('h2', {}, 'Desenele de colorat'), mostre),
  );

  async function porneste() {
    if (!A) {
      try {
        A = await vineA;
      } catch (ex) {
        return toast(ex.message, 'error');
      }
    }
    const ocupati = new Set();
    const scena = h('div', { class: `atelier-scena n${cati}` });
    const inchide = () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      for (const k of colturi.children) k.elibereaza?.();
      scena.remove();
    };
    const colturi = h('div', { class: 'at-colturi' });
    scena.append(
      h('div', { class: 'at-bara' },
        h('b', {}, '🎨 Atelierul de pictură'),
        h('span', { class: 'at-bara-dreapta' },
          h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : scena.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg'),
          h('button', { class: 'btn', onclick: async () => {
            const nesalvate = [...colturi.children].some((k) => k.nesalvat?.());
            if (nesalvate && !(await confirmModal({ title: 'Închideți atelierul?', message: 'Unele picturi nu sunt terminate. Dacă închideți acum, ele nu se salvează.', confirmLabel: 'Închide', danger: true }))) return;
            inchide();
          } }, '✖ Închide'))),
      colturi,
    );
    // un elev ales într-un colț nu mai poate fi ales în celelalte (listele deja deschise se actualizează)
    const reimprospateazaNume = () => scena.querySelectorAll('.at-nume-btn[data-elev]').forEach((b) => (b.disabled = ocupati.has(Number(b.dataset.elev))));
    for (let i = 0; i < cati; i++) colturi.append(colt(i));
    atingeriSimultane(scena);
    pagina.append(scena);
    scena.requestFullscreen?.().catch(() => {});

    // ----- un colț al ecranului: alege numele, alege desenul, pictează, salvează -----
    function colt(i) {
      const el = h('section', { class: `at-colt c${i}` });
      let elev = null;
      let plansa = null;
      let salvat = false;
      let neplecata = null; // pictura terminată care nu a ajuns încă pe server
      el.nesalvat = () => !!neplecata || (plansa && plansa.aPictat() && !salvat);
      const elibereaza = () => (plansa?.elibereaza(), (plansa = null));
      el.elibereaza = elibereaza;

      function alegeNume() {
        el.replaceChildren(
          h('h2', { class: 'at-titlu' }, 'Cine pictează aici?'),
          h('div', { class: 'at-nume' },
            elevi.map((s) => h('button', { class: 'at-nume-btn', 'data-elev': s.id, disabled: ocupati.has(s.id), onclick: () => {
              if (ocupati.has(s.id)) return; // l-a ales deja alt colț
              elev = s;
              ocupati.add(s.id);
              reimprospateazaNume();
              alegeDesen();
            } }, numeElev(s))),
            h('button', { class: 'at-nume-btn fara', onclick: () => ((elev = null), alegeDesen()) }, '🙂 Fără nume (nu se salvează)')),
        );
      }
      function alegeDesen() {
        el.replaceChildren(
          h('div', { class: 'at-sus' },
            h('button', { class: 'btn btn-sm', onclick: () => (elev && ocupati.delete(elev.id), (neplecata = null), alegeNume(), reimprospateazaNume()) }, '←'),
            h('h2', { class: 'at-titlu' }, elev ? `${numeElev(elev)}, ce pictezi?` : 'Ce pictezi?')),
          h('div', { class: 'at-desene' },
            [...modeleScoala(), FOAIE].map((x) => h('button', { class: `at-desen-btn ${sezon.has(x) ? 'sezon' : ''}`, onclick: () => picteaza(x) }, A.miniatura(x, { marime: 140 }), h('span', {}, `${x.icon} ${x.nume}`), sezon.has(x) ? h('span', { class: 'at-acum' }, '✨ Acum') : null))),
        );
      }
      function picteaza(desen) {
        elibereaza();
        salvat = false;
        plansa = new A.Plansa(desen, { interactiv: true, raza: 14, culoare: A.CULORI[0].c });
        plansa.onPictat = () => btnInapoi.disabled = !plansa.istoric.length;
        const godeuri = A.CULORI.map((k) =>
          h('button', { class: 'at-godeu', title: k.nume, 'aria-label': k.nume, style: { '--c': k.c }, onclick: (e) => {
            plansa.culoare = k.c;
            plansa.unealta = 'pensula';
            el.querySelectorAll('.at-godeu, .at-apa').forEach((b) => b.classList.remove('ales'));
            e.currentTarget.classList.add('ales');
            sunet('pop');
          } }));
        godeuri[0].classList.add('ales');
        const apa = h('button', { class: 'at-apa', title: 'Apă: luminează culoarea', onclick: (e) => {
          plansa.unealta = 'apa';
          el.querySelectorAll('.at-godeu, .at-apa').forEach((b) => b.classList.remove('ales'));
          e.currentTarget.classList.add('ales');
        } }, '💧');
        const pensule = [[8, 'Pensulă subțire'], [14, 'Pensulă mijlocie'], [26, 'Pensulă groasă']].map(([r, t]) =>
          h('button', { class: `at-pensula ${r === 14 ? 'ales' : ''}`, title: t, 'aria-label': t, onclick: (e) => {
            plansa.raza = r;
            el.querySelectorAll('.at-pensula').forEach((b) => b.classList.remove('ales'));
            e.currentTarget.classList.add('ales');
          } }, h('i', { style: { width: `${r * 0.9}px`, height: `${r * 0.9}px` } })));
        const btnInapoi = h('button', { class: 'btn btn-sm', disabled: true, title: 'Înapoi un pas', onclick: () => (plansa.inapoi(), (btnInapoi.disabled = !plansa.istoric.length)) }, '↩️');
        const cuminte = h('button', { class: 'btn btn-sm ales', title: 'Pensula cuminte nu iese din contur', onclick: () => {
          plansa.peContur = !plansa.peContur;
          cuminte.classList.toggle('ales', plansa.peContur);
          cuminte.textContent = plansa.peContur ? '🖍️ Cuminte' : '🖌️ Liberă';
        } }, '🖍️ Cuminte');
        el.replaceChildren(
          h('div', { class: 'at-sus' },
            h('button', { class: 'btn btn-sm', title: 'Alt desen', onclick: async () => {
              if (plansa.aPictat() && !salvat && !(await confirmModal({ title: 'Alegi alt desen?', message: 'Pictura de acum nu s-a salvat. O lași baltă?', confirmLabel: 'Da, alt desen' }))) return;
              elibereaza();
              alegeDesen();
            } }, '←'),
            h('b', { class: 'at-cine' }, elev ? numeElev(elev) : '🙂', ` · ${desen.icon} ${desen.nume}`),
            h('span', { class: 'at-unelte' }, cuminte, btnInapoi, h('button', { class: 'btn btn-sm', title: 'Șterge tot', onclick: async () => {
              if (await confirmModal({ title: 'Ștergi tot?', message: 'Foaia rămâne curată, ca la început.', confirmLabel: 'Șterge', danger: true })) plansa.sterge(), (btnInapoi.disabled = false);
            } }, '🗑️'))),
          h('div', { class: 'at-loc' }, plansa.el),
          h('div', { class: 'at-cutie' },
            h('div', { class: 'at-godeuri' }, godeuri, apa),
            h('div', { class: 'at-jos' }, h('div', { class: 'at-pensule' }, pensule), h('button', { class: 'btn btn-primary at-gata', onclick: () => termina(desen) }, '✅ Am terminat'))),
        );
      }
      async function termina(desen) {
        if (!plansa.aPictat()) return toast('Pictează mai întâi ceva pe foaie. 🙂');
        const imagine = plansa.exporta('image/jpeg', 0.88);
        elibereaza(); // pictura e acum în imagine: pânzele nu mai trebuie ținute în memoria tablei
        if (elev) neplecata = imagine;
        salveaza(desen, imagine);
        sunet('fanfara');
        confetti();
      }
      async function salveaza(desen, imagine) {
        const titlu = desen.id === 'liber' ? 'Pictura mea' : desen.nume;
        const stare = h('p', { class: 'at-stare' }, elev ? 'Se salvează…' : 'Pictura nu are nume, deci nu se salvează în galerie. O poți descărca.');
        const descarca = h('a', { class: 'btn', href: imagine, download: `${elev ? elev.first_name : 'pictura'}-${desen.id}.jpg` }, '⬇️ Descarcă');
        el.replaceChildren(
          h('div', { class: 'at-final' },
            h('h2', { class: 'at-titlu' }, elev ? `Bravo, ${elev.first_name}! 🎉` : 'Bravo! 🎉'),
            h('img', { class: 'at-tablou', src: imagine, alt: titlu }),
            stare,
            h('div', { class: 'at-final-btn' }, descarca, h('button', { class: 'btn btn-primary', onclick: async () => {
              if (neplecata && !(await confirmModal({ title: 'Pictura nu s-a salvat', message: 'Dacă treci la alt copil, pictura de acum se pierde. O poți descărca înainte.', confirmLabel: 'Treci mai departe' }))) return;
              neplecata = null;
              if (elev) ocupati.delete(elev.id);
              alegeNume();
              reimprospateazaNume();
            } }, '🎨 Urmează alt copil'))),
        );
        if (!elev) return;
        try {
          const r = await api.post('/desene', { student_id: elev.id, desen: desen.id, titlu, imagine, trimite: laParinti });
          salvat = true;
          neplecata = null;
          stare.textContent = `✅ Salvată în galeria ${alCui(elev.first_name, elev.gender)}.` + (laParinti ? (r.parinti ? ' 📨 Am trimis-o și părinților.' : ' (Părinții nu au încă aplicația familiei.)') : '');
          for (const dp of r.diplome || []) {
            const fin = el.querySelector('.at-final');
            fin.insertBefore(h('div', { class: 'at-diploma' }, h('span', { class: 'ic' }, dp.emoji), h('div', {}, h('b', {}, `Diplomă nouă: ${dp.title}`), h('small', {}, `${r.total} picturi în galerie. Diploma se poate tipări din pagina „Diplome”.`))), stare);
            sunet('stea');
          }
          if (!r.diplome?.length && r.urmatoarea) stare.append(h('small', { class: 'at-pana' }, `🎨 ${r.total} ${r.total === 1 ? 'pictură' : 'picturi'} · încă ${r.urmatoarea.n - r.total} până la diploma „${r.urmatoarea.title.replace('!', '')}”`));
        } catch (e) {
          stare.textContent = `Nu am putut salva: ${e.message}`;
          stare.append(' ', h('button', { class: 'btn btn-sm', onclick: () => salveaza(desen, imagine) }, 'Încearcă din nou'));
        }
      }
      alegeNume();
      return el;
    }
  }

  return pagina;
}

// Pe tablă pictează mai mulți copii deodată. Cât timp un copil ține degetul pe foaie, browserul
// nu mai transformă atingerile celorlalți în „click” (click-ul vine doar de la primul deget de pe
// ecran), deci butoanele lor (culori, pensule, „Am terminat”) nu răspundeau. Aici le apăsăm noi,
// când degetul se ridică tot pe butonul pe care a coborât; un click venit totuși și de la browser
// pentru aceeași atingere e ignorat, ca să nu se apese de două ori.
function atingeriSimultane(scena) {
  const jos = new Map();
  scena.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || e.isPrimary) return;
    const b = e.target.closest?.('button');
    if (b && !b.disabled) jos.set(e.pointerId, b);
  });
  scena.addEventListener('pointerup', (e) => {
    const b = jos.get(e.pointerId);
    jos.delete(e.pointerId);
    if (!b || b.disabled || !b.isConnected) return;
    if (document.elementFromPoint(e.clientX, e.clientY)?.closest('button') !== b) return;
    b._atinsLa = performance.now();
    b.click();
  });
  scena.addEventListener('pointercancel', (e) => jos.delete(e.pointerId));
  scena.addEventListener('click', (e) => {
    const b = e.target.closest?.('button');
    if (e.isTrusted && b && performance.now() - (b._atinsLa || -1e9) < 800) e.stopImmediatePropagation(), e.preventDefault();
  }, true);
}

// ---------- expoziția: picturile, pe rând, ca într-o galerie de artă ----------
const scurt = (nume) => {
  const [p, ...r] = String(nume).split(' ');
  return r.length ? `${p} ${r.at(-1)[0]}.` : p;
};
function expozitie(lista, numeClasa, unde) {
  if (!lista.length) return toast('Încă nu sunt picturi de arătat.');
  const ordine = [...lista].sort(() => Math.random() - 0.5);
  const PAS = 7000;
  let i = 0, pauza = false, timer = null, liniste = null;
  const src = (x) => `/api/desene/${x.id}/imagine`;
  const img = h('img', { class: 'ex-img', alt: '' });
  const titlu = h('b');
  const autor = h('span');
  const nr = h('span', { class: 'ex-nr' });
  const tablou = h('div', { class: 'ex-tablou' }, h('div', { class: 'ex-rama' }, h('div', { class: 'ex-paspartu' }, img)), h('div', { class: 'ex-placa' }, titlu, autor));
  const btnPauza = h('button', { class: 'ex-btn', title: 'Pauză', onclick: () => ((pauza = !pauza), (btnPauza.textContent = pauza ? '▶' : '⏸'), programeaza()) }, '⏸');
  const inchide = () => {
    clearTimeout(timer);
    clearTimeout(liniste);
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    scena.remove();
  };
  const scena = h('div', { class: 'expozitie' },
    h('div', { class: 'ex-sus' }, '🖼️ Expoziția clasei', h('small', {}, numeClasa)),
    tablou,
    h('div', { class: 'ex-control' },
      h('button', { class: 'ex-btn', title: 'Înapoi', onclick: () => arata(i - 1) }, '⏮'),
      btnPauza,
      h('button', { class: 'ex-btn', title: 'Următoarea', onclick: () => arata(i + 1) }, '⏭'),
      nr,
      h('button', { class: 'ex-btn', title: 'Ecran întreg', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : scena.requestFullscreen?.()).catch?.(() => {}) }, '⛶'),
      h('button', { class: 'ex-btn', title: 'Închide', onclick: inchide }, '✖')));
  function programeaza() {
    clearTimeout(timer);
    if (!pauza && ordine.length > 1) timer = setTimeout(() => arata(i + 1), PAS);
  }
  function arata(k) {
    i = (k + ordine.length) % ordine.length;
    const x = ordine[i];
    img.src = src(x);
    titlu.textContent = `„${x.titlu}”`;
    autor.textContent = `pictată de ${scurt(x.nume)}`;
    nr.textContent = `${i + 1} / ${ordine.length}`;
    tablou.classList.remove('intra');
    void tablou.offsetWidth;
    tablou.classList.add('intra');
    new Image().src = src(ordine[(i + 1) % ordine.length]); // următoarea se încarcă dinainte
    programeaza();
  }
  function taste(e) {
    if (e.key === 'ArrowRight') arata(i + 1);
    else if (e.key === 'ArrowLeft') arata(i - 1);
    else if (e.key === ' ') (e.preventDefault(), btnPauza.click());
    else if (e.key === 'Escape' && !document.fullscreenElement) inchide();
  }
  // butoanele dispar când nimeni nu atinge ecranul
  const treaz = () => {
    scena.classList.remove('liniste');
    clearTimeout(liniste);
    liniste = setTimeout(() => scena.classList.add('liniste'), 3000);
  };
  scena.addEventListener('pointermove', treaz);
  scena.addEventListener('pointerdown', treaz);
  document.addEventListener('keydown', taste);
  unde.append(scena);
  scena.requestFullscreen?.().catch(() => {});
  treaz();
  arata(0);
}

// ---------- galeria clasei ----------
export async function galeriePagina({ params }) {
  const [d, g] = await Promise.all([api.get(`/classes/${params.id}`), api.get(`/classes/${params.id}/desene`)]);
  const c = d.class;
  let filtru = '';
  const grila = h('div', { class: 'at-galerie' });
  const elevi = [...new Map(g.desene.map((x) => [x.student_id, x.nume])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'ro'));
  const cand = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleDateString('ro-RO', { day: 'numeric', month: 'long' });

  function deseneaza() {
    const lista = g.desene.filter((x) => !filtru || x.student_id === Number(filtru));
    grila.replaceChildren(
      ...(lista.length
        ? lista.map((x) => {
            const src = `/api/desene/${x.id}/imagine`;
            const trimite = h('button', { class: 'btn btn-sm', disabled: !x.parinti, title: x.parinti ? 'Trimite părinților, în aplicația familiei' : 'Părinții nu au încă aplicația familiei', onclick: async () => {
              try {
                const r = await api.post(`/desene/${x.id}/trimite`, {});
                x.trimis = r.trimis;
                toast(r.parinti ? '📨 Am trimis pictura părinților.' : 'Părinții nu au încă aplicația familiei.');
                deseneaza();
              } catch (e) {
                toast(e.message, 'error');
              }
            } }, x.trimis ? '📨 Retrimite' : '📨 Trimite părinților');
            return h('figure', { class: 'at-tablou-card' },
              h('img', { src, alt: `${x.titlu} – ${x.nume}`, loading: 'lazy', onclick: () => modal({ title: `${x.titlu} · ${x.nume}`, wide: true, body: h('img', { src, class: 'at-tablou-mare', alt: x.titlu }), actions: [h('a', { class: 'btn', href: src, download: `${x.nume}-${x.desen}.jpg` }, '⬇️ Descarcă')] }) }),
              h('figcaption', {}, h('b', {}, x.nume), h('small', {}, `${x.titlu} · ${cand(x.created_at)}${x.trimis ? ' · trimisă părinților ✓' : ''}`),
                // motivul se vede și pe tablă sau pe telefon, unde nu apare textul la trecerea mouse-ului
                x.parinti ? null : h('small', { class: 'muted' }, 'Părinții nu au încă aplicația familiei.')),
              h('div', { class: 'at-tablou-btn' },
                trimite,
                h('a', { class: 'btn btn-sm', href: src, download: `${x.nume}-${x.desen}.jpg`, title: 'Descarcă' }, '⬇️'),
                h('button', { class: 'btn btn-sm', title: 'Șterge', onclick: async () => {
                  if (!(await confirmModal({ title: 'Ștergeți pictura?', message: `Pictura „${x.titlu}” a ${x.nume} dispare din galerie.`, confirmLabel: 'Șterge', danger: true }))) return;
                  try {
                    await api.del(`/desene/${x.id}`);
                  } catch (e) {
                    return toast(e.message, 'error');
                  }
                  g.desene = g.desene.filter((y) => y.id !== x.id);
                  toast('Am șters pictura.');
                  deseneaza();
                } }, '🗑️')));
          })
        : [h('p', { class: 'muted' }, 'Încă nu sunt picturi. Deschideți Atelierul de pictură în pauză!')]),
    );
  }
  deseneaza();
  const porneste = () => expozitie(g.desene.filter((x) => !filtru || x.student_id === Number(filtru)), c.name, ecran);
  const ecran = h('div', {},
    pageHead('🖼️ Galeria clasei', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Galeria' }],
      sub: 'Picturile din Atelierul de pictură, pe elevi. Le puteți descărca sau trimite părinților.',
      actions: [
        elevi.length ? h('select', { class: 'input', onchange: (e) => ((filtru = e.target.value), deseneaza()) }, h('option', { value: '' }, 'Toți elevii'), elevi.map(([id, n]) => h('option', { value: id }, n))) : null,
        h('button', { class: 'btn btn-accent', disabled: !g.desene.length, onclick: porneste }, '🖼️ Expoziție pe tablă'),
        h('a', { class: 'btn btn-primary', href: `/clasa/${c.id}/atelier`, 'data-link': '' }, '🎨 Atelierul de pictură'),
      ],
    }),
    h('section', { class: 'card' }, grila));
  if (new URLSearchParams(location.search).has('expozitie') && g.desene.length) setTimeout(porneste, 0);
  return ecran;
}
