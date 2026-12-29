// Înainte de joc: lecția (lecțiile) predată, nivelul și întrebările profesorilor.
import { h, toast } from '../ui.js';
import { catalogLectii, lectiiPeMaterii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';
import { imgMascotaMaterie } from '../mascote.js';
import { cardSezon, pentruJoc } from '../sezon/alegere.js'; // 🗓️ pachetele de sezon (Ș4)

/** Materiile cu întrebări în jocuri, pe clase (aceleași ca Q.disponibile din jocuri; verificat în test/materii.test.js). */
export const MATERII_CLASA = {
  0: ['matematica', 'romana', 'stiinte', 'engleza', 'dezvoltare', 'muzica', 'arte', 'sport'],
  1: ['matematica', 'romana', 'stiinte', 'engleza', 'dezvoltare', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana', 'spaniola', 'italiana'],
  2: ['matematica', 'romana', 'stiinte', 'engleza', 'dezvoltare', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana', 'spaniola', 'italiana'],
  3: ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana', 'spaniola', 'italiana'],
  4: ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana', 'spaniola', 'italiana'],
};
/** Domeniile extracurriculare (nu sunt în programă; nebifate implicit). */
export const EXTRACURRICULARE = ['rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana', 'spaniola', 'italiana'];
const eExtra = (m) => EXTRACURRICULARE.includes(m);
const numePentru = (m, grade) => (m === 'stiinte' && grade <= 2 ? 'Explorarea mediului' : numeMaterie(m));

const cheie = (classId) => `jocuri:alegeri:${classId}`;
const citeste = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null');
  } catch {
    return null;
  }
};

/**
 * Cardul „Ce exersăm azi?”. Întoarce {el, valori(), eroare()}.
 * O singură alegere, în trei pași: nivelul (ușor / normal / avansat), apoi DE UNDE vin întrebările —
 * „Lecția predată azi” (bifezi lecțiile) SAU „Amestec din materii” (bifezi materiile) —, apoi, opțional,
 * întrebările profesorilor. Lecțiile și materiile nu se mai aleg pe rând, de două ori.
 * profQuestions: întrebările profesorilor din școală (pentru a arăta câte sunt la clasa asta).
 */
export function alegereLectii(cls, profQuestions) {
  const grade = cls.grade >= 0 && cls.grade <= 4 ? cls.grade : null;
  // CP–IV: „Lecția predată azi” (la CP, lecțiile animate, cu întrebările din banca-cp) sau „Amestec din materii”
  const cuLectii = grade != null;
  const salvat = citeste(cheie(cls.id)) || {};
  const stare = {
    nivel: ['recapitulare', 'avansat'].includes(salvat.nivel) ? salvat.nivel : 'normal',
    profesor: ['doar', 'fara'].includes(salvat.profesor) ? salvat.profesor : 'amestecat',
    lectii: new Set(Array.isArray(salvat.lectii) ? salvat.lectii : []),
    // 🔁 Amestecul săptămânii (views/amestec.js): lecțiile din programă pe care lista de aici nu le are (id → {titlu, materie})
    titluri: salvat.titluri && typeof salvat.titluri === 'object' ? salvat.titluri : {},
    // ziua amestecului: eticheta „🔁 Amestecul săptămânii” rămâne doar în ziua în care a fost făcut
    amestec: salvat.amestec === new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date()) ? salvat.amestec : null,
  };
  stare.sursa = !cuLectii ? 'materii' : ['lectie', 'materii'].includes(salvat.sursa) ? salvat.sursa : stare.lectii.size ? 'lectie' : 'materii';
  const toate = grade != null ? MATERII_CLASA[grade] : [];
  const programa = toate.filter((m) => !eExtra(m));
  const extra = toate.filter(eExtra);
  const materiiSalvate = (Array.isArray(salvat.materii) ? salvat.materii : []).filter((m) => toate.includes(m));
  stare.materii = new Set(materiiSalvate.length ? materiiSalvate : programa);
  const salveaza = () => localStorage.setItem(cheie(cls.id), JSON.stringify({ ...stare, lectii: [...stare.lectii], materii: [...stare.materii] }));
  const aleClasei = profQuestions.filter((q) => q.grade === grade);

  let L = null;
  let materieActiva = null;

  // ---------- 1. Nivelul ----------
  const NIVELURI = [
    ['recapitulare', '🟢 Ușor', 'Cu explicații: mai puține variante, numere mai mici, mai mult timp și explicația răspunsului corect.'],
    ['normal', '🔵 Normal', 'Întrebări la nivelul clasei.'],
    ['avansat', '🔴 Avansat', 'Întrebări mai grele, și de la clasa următoare, cu mai puțin timp de gândire.'],
  ];
  const nivelBox = h('div', { class: 'alegere-optiuni trei' });
  const deseneazaNivel = () =>
    nivelBox.replaceChildren(
      ...NIVELURI.map(([v, titlu, desc]) =>
        h('button', { class: `mod-opt ${stare.nivel === v ? 'on' : ''}`, 'aria-pressed': String(stare.nivel === v), onclick: () => ((stare.nivel = v), salveaza(), deseneazaNivel()) }, h('b', {}, titlu), h('span', { class: 'muted small' }, desc)),
      ),
    );
  deseneazaNivel();

  // ---------- 2. De unde vin întrebările ----------
  const sursaBox = h('div', { class: 'alegere-optiuni' });
  const panou = h('div');
  const deseneazaSursa = () => {
    const n = stare.lectii.size;
    sursaBox.replaceChildren(
      h(
        'button',
        { class: `mod-opt ${stare.sursa === 'lectie' ? 'on' : ''}`, 'aria-pressed': String(stare.sursa === 'lectie'), onclick: () => ((stare.sursa = 'lectie'), salveaza(), deseneazaSursa()) },
        h('b', {}, '📖 Lecția predată azi'),
        h('span', { class: 'muted small' }, n ? `${n === 1 ? '1 lecție bifată' : `${n} lecții bifate`}` : 'Bifați lecția (sau lecțiile) de azi, ca elevii s-o fixeze.'),
      ),
      h(
        'button',
        { class: `mod-opt ${stare.sursa === 'materii' ? 'on' : ''}`, 'aria-pressed': String(stare.sursa === 'materii'), onclick: () => ((stare.sursa = 'materii'), salveaza(), deseneazaSursa()) },
        h('b', {}, '🔀 Amestec din materii'),
        h('span', { class: 'muted small' }, `Recapitulare din materiile bifate (${stare.materii.size}).`),
      ),
    );
    panou.replaceChildren(stare.sursa === 'lectie' ? panouLectii : panouMaterii);
    if (stare.sursa === 'lectie') deseneazaLectii();
    else deseneazaMaterii();
  };

  // ---------- 2a. Lecțiile: filele materiilor (doar navigare) + lecțiile cu bifă ----------
  const rezumat = h('div', { class: 'lectii-rezumat' });
  const file = h('div', { class: 'lectii-file', role: 'tablist', 'aria-label': 'Materia' });
  const continut = h('div', { class: 'lectii-lista' });
  const panouLectii = h('div', { class: 'stack' }, rezumat, h('div', { class: 'muted small' }, 'Alegeți materia de sus, apoi bifați lecția predată:'), file, continut);

  function deseneazaLectii() {
    if (!L) return rezumat.replaceChildren(h('div', { class: 'muted se-incarca' }, 'Se încarcă lecțiile…'));
    // lecțiile salvate care nu (mai) există sunt ignorate
    for (const id of [...stare.lectii]) if (!L.gaseste(id) && !aleClasei.some((q) => q.lesson === id) && !stare.titluri[id]) stare.lectii.delete(id);
    const dinAmestec = (id) => (stare.titluri[id] ? { id, titlu: stare.titluri[id].titlu, subject: stare.titluri[id].materie } : null);
    const alese = [...stare.lectii].map((id) => L.gaseste(id) || dinAmestec(id)).filter(Boolean);
    const schimba = () => (salveaza(), deseneazaSursa());
    rezumat.replaceChildren(
      alese.length
        ? h(
            'div',
            {},
            h('b', {}, stare.amestec ? `🔁 Amestecul săptămânii, ${alese.length} lecții: ` : alese.length === 1 ? '✅ Lecția aleasă: ' : `✅ ${alese.length} lecții alese: `),
            alese.map((l) => h('span', { class: 'chip lectie-aleasa', title: 'Apăsați ca s-o scoateți', onclick: () => (stare.lectii.delete(l.id), schimba()) }, `${l.titlu} ✕`)),
            h('button', { class: 'btn btn-sm btn-ghost', onclick: () => (stare.lectii.clear(), (stare.amestec = null), schimba()) }, 'Scoate toate'),
          )
        : h('div', { class: 'aviz' }, '👉 Bifați mai jos lecția predată azi.'),
    );
    const cuLectii = lectiiPeMaterii(L, grade);
    const grupe = toate.map((m) => cuLectii.find((g) => g.subject === m) || { subject: m, nume: numePentru(m, grade), unitati: null });
    for (const g of cuLectii) if (!grupe.includes(g)) grupe.push(g);
    if (!materieActiva || !grupe.some((g) => g.subject === materieActiva)) materieActiva = (alese[0] && L.materieJoc(alese[0].subject)) || grupe[0]?.subject;
    file.replaceChildren(
      ...grupe.map((g) => {
        const n = [...(g.unitati?.values() || [])].flat().filter((l) => stare.lectii.has(l.id)).length;
        const activ = g.subject === materieActiva;
        return h(
          'button',
          { class: `fila ${activ ? 'activa' : ''}`, role: 'tab', 'aria-selected': String(activ), title: eExtra(g.subject) ? 'Extracurricular' : null, onclick: () => ((materieActiva = g.subject), deseneazaLectii()) },
          imgMascotaMaterie(g.subject, 28, 'fila-mascota'),
          eExtra(g.subject) ? '🌟 ' : '',
          g.nume,
          n ? h('span', { class: 'fila-nr' }, String(n)) : null,
        );
      }),
    );
    const g = grupe.find((x) => x.subject === materieActiva);
    continut.replaceChildren(
      ...(g && !g.unitati
        ? [
            h(
              'p',
              { class: 'muted' },
              grade === 3 && ['istorie', 'geografie'].includes(g.subject)
                ? `${g.nume} se studiază după programă din clasa a IV-a. Pentru întrebări ușoare de ${g.nume.toLowerCase()}, alegeți „Amestec din materii”.`
                : `Pentru ${g.nume} nu avem încă lecții împărțite pe capitole. Alegeți „Amestec din materii” și bifați ${g.nume}.`,
            ),
          ]
        : g
        ? [...g.unitati].map(([unitate, lectii]) =>
            h(
              'div',
              { class: 'lectii-unitate' },
              h('div', { class: 'lectii-titlu' }, unitate),
              lectii.map((l) => {
                const nProf = aleClasei.filter((q) => q.lesson === l.id).length;
                return h(
                  'label',
                  { class: `lectie-opt ${stare.lectii.has(l.id) ? 'on' : ''}` },
                  h('input', { type: 'checkbox', checked: stare.lectii.has(l.id), onchange: (e) => (e.target.checked ? stare.lectii.add(l.id) : stare.lectii.delete(l.id), schimba()) }),
                  h('span', {}, l.titlu),
                  nProf ? h('span', { class: 'badge info' }, `+${nProf} ale profesorilor`) : null,
                );
              }),
            ),
          )
        : [h('p', { class: 'muted' }, 'Nu avem încă lecții pentru această clasă.')]),
    );
  }

  // ---------- 2b. Materiile: bife + „toate” dintr-un singur click ----------
  const panouMaterii = h('div', { class: 'stack' });
  function deseneazaMaterii() {
    const schimba = () => (salveaza(), deseneazaSursa());
    const bifa = (m) =>
      h(
        'button',
        {
          class: `bifa ${stare.materii.has(m) ? 'on' : ''}`,
          'aria-pressed': String(stare.materii.has(m)),
          onclick: () => {
            if (stare.materii.has(m)) {
              if (stare.materii.size > 1) stare.materii.delete(m);
              else return toast('Lăsați cel puțin o materie bifată.');
            } else stare.materii.add(m);
            schimba();
          },
        },
        h('span', { class: 'bifa-box', 'aria-hidden': 'true' }, stare.materii.has(m) ? '✓' : ''),
        numePentru(m, grade),
      );
    const toateBifate = (lista) => lista.every((m) => stare.materii.has(m));
    const comuta = (lista) => {
      if (toateBifate(lista)) {
        const ramase = [...stare.materii].filter((m) => !lista.includes(m));
        if (!ramase.length) return toast('Lăsați cel puțin o materie bifată.');
        stare.materii = new Set(ramase);
      } else lista.forEach((m) => stare.materii.add(m));
      schimba();
    };
    panouMaterii.replaceChildren(
      h(
        'div',
        { class: 'grup-bife' },
        h('div', { class: 'grup-cap' }, h('b', {}, '📘 Din programă'), h('button', { class: 'btn btn-sm', onclick: () => comuta(programa) }, toateBifate(programa) ? '✕ Debifează toate' : '✓ Bifează toate')),
        h('div', { class: 'lectii-materii' }, ...programa.map(bifa)),
      ),
      ...(extra.length
        ? [h(
            'div',
            { class: 'grup-bife' },
            h('div', { class: 'grup-cap' }, h('b', {}, '🌟 Extracurricular'), h('button', { class: 'btn btn-sm', onclick: () => comuta(extra) }, toateBifate(extra) ? '✕ Debifează toate' : '✓ Bifează toate')),
            h('div', { class: 'lectii-materii' }, ...extra.map(bifa)),
          )]
        : []),
    );
  }

  // ---------- 3. Întrebările profesorilor ----------
  const selProf = h(
    'select',
    { onchange: (e) => ((stare.profesor = e.target.value), salveaza()) },
    [
      ['amestecat', 'Amestecate cu ale jocului'],
      ['doar', 'Doar întrebările profesorilor'],
      ['fara', 'Fără întrebările profesorilor'],
    ].map(([v, t]) => h('option', { value: v, selected: v === stare.profesor }, t)),
  );

  // 🗓️ pachetul de sezon: o apăsare îl face lecția jocului; „Pachete de sezon” deschide fila lor (Tradiții românești)
  const laPachete = () => { stare.sursa = 'lectie'; materieActiva = 'traditii'; salveaza(); deseneazaSursa(); file.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); };
  const sezon = cardSezon({ grade, ales: (id) => stare.sursa === 'lectie' && stare.lectii.has(id), lista: laPachete, alege: (id) => { stare.lectii = new Set([id]); laPachete(); } });

  // ---------- 4. Formatele întrebărilor (Ș1): doar clasice sau amestecate cu cele noi; se ține minte pe dispozitiv ----------
  const formateAlese = () => {
    try {
      return localStorage.getItem('jocuri:formate') === 'clasice' ? 'clasice' : 'amestecate';
    } catch {
      return 'amestecate';
    }
  };
  const selFormate = h(
    'select',
    { onchange: (e) => localStorage.setItem('jocuri:formate', e.target.value) },
    [
      ['amestecate', 'Amestecate (recomandat)'],
      ['clasice', 'Doar clasice'],
    ].map(([v, t]) => h('option', { value: v, selected: v === formateAlese() }, t)),
  );

  const el = h(
    'section',
    { class: 'card' },
    h('div', { class: 'card-head' }, h('h2', {}, '📚 Ce exersăm azi?')),
    h(
      'div',
      { class: 'stack' },
      h('div', { class: 'field' }, h('span', {}, '1. Nivelul'), nivelBox),
      cuLectii
        ? h('div', { class: 'field' }, h('span', {}, '2. Din ce punem întrebări?'), sezon, sursaBox, panou)
        : h('p', { class: 'muted' }, 'Lecțiile din programă sunt disponibile pentru clasele CP–IV.'),
      h(
        'label',
        { class: 'field field-ingust' },
        h('span', {}, `3. Întrebările profesorilor${grade != null ? ` (${aleClasei.length} pentru ${['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'][grade]})` : ''}`),
        selProf,
      ),
      h(
        'label',
        { class: 'field field-ingust' },
        h('span', {}, '4. Formate'),
        selFormate,
        h('small', { class: 'muted' }, 'Amestecate: printre întrebările cu variante apar și Adevărat sau nu?, Unește perechile, Ordonează, Sortează în coșuri, Dreapta numerelor și Scrie răspunsul.'),
      ),
    ),
  );

  if (cuLectii) {
    deseneazaSursa();
    catalogLectii()
      .then((cat) => ((L = cat), stare.sursa === 'lectie' && deseneazaLectii()))
      .catch((ex) => rezumat.replaceChildren(h('div', { class: 'form-error' }, ex.message)));
  }

  return {
    el,
    valori: () => ({ nivel: stare.nivel, profesor: stare.profesor, lectii: cuLectii && stare.sursa === 'lectie' ? [...stare.lectii] : [], materii: [...stare.materii] }),
    /** Ce scriem pentru joc: alegerea și întrebările (cu ale pachetelor de sezon alese, legate de lecția lor). */
    pentruJoc: (profQuestions) => pentruJoc({ nivel: stare.nivel, profesor: stare.profesor, lectii: cuLectii && stare.sursa === 'lectie' ? [...stare.lectii] : [], materii: [...stare.materii] }, profQuestions, grade),
    /** Mesaj dacă alegerea nu e completă (de ex. „Lecția predată” fără nicio lecție bifată). */
    eroare: () => (cuLectii && stare.sursa === 'lectie' && !stare.lectii.size ? 'Bifați lecția predată azi sau alegeți „🔀 Amestec din materii”.' : ''),
  };
}
