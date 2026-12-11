// Înainte de joc: lecția (lecțiile) predată, nivelul și întrebările profesorilor.
import { h } from '../ui.js';
import { catalogLectii, lectiiPeMaterii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';

/** Materiile cu întrebări în jocuri, pe clase (aceleași ca Q.disponibile din jocuri; verificat în test/materii.test.js). */
export const MATERII_CLASA = {
  1: ['matematica', 'romana', 'stiinte', 'engleza', 'dezvoltare', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana'],
  2: ['matematica', 'romana', 'stiinte', 'engleza', 'dezvoltare', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana'],
  3: ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana'],
  4: ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica', 'muzica', 'arte', 'rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana'],
};
/** Domeniile extracurriculare (nu sunt în programă; nebifate implicit). */
export const EXTRACURRICULARE = ['rutiera', 'siguranta', 'financiara', 'ecologie', 'online', 'cultura', 'sah', 'traditii', 'sport', 'franceza', 'germana'];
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
 * Cardul „Ce exersăm azi?”. Întoarce {el, valori()} — valori() = {nivel, profesor, lectii}.
 * profQuestions: întrebările profesorilor din școală (pentru a arăta câte sunt la clasa asta).
 */
export function alegereLectii(cls, profQuestions) {
  const grade = cls.grade >= 1 && cls.grade <= 4 ? cls.grade : null;
  const salvat = citeste(cheie(cls.id)) || {};
  const stare = {
    nivel: salvat.nivel === 'recapitulare' ? 'recapitulare' : 'normal',
    profesor: ['doar', 'fara'].includes(salvat.profesor) ? salvat.profesor : 'amestecat',
    lectii: new Set(Array.isArray(salvat.lectii) ? salvat.lectii : []),
  };
  const toate = grade ? MATERII_CLASA[grade] : [];
  const materiiSalvate = (Array.isArray(salvat.materii) ? salvat.materii : []).filter((m) => toate.includes(m));
  stare.materii = new Set(materiiSalvate.length ? materiiSalvate : toate.filter((m) => !eExtra(m)));
  const salveaza = () => localStorage.setItem(cheie(cls.id), JSON.stringify({ ...stare, lectii: [...stare.lectii], materii: [...stare.materii] }));
  const aleClasei = profQuestions.filter((q) => q.grade === grade);

  let L = null;
  let materieActiva = null;
  const rezumat = h('div', { class: 'lectii-rezumat' });
  const materii = h('div', { class: 'lectii-materii' });
  const bifeMaterii = h('div');
  const continut = h('div', { class: 'lectii-lista' });

  const deseneaza = () => {
    if (!L) return;
    // lecțiile salvate care nu (mai) există sunt ignorate
    for (const id of [...stare.lectii]) if (!L.gaseste(id) && !aleClasei.some((q) => q.lesson === id)) stare.lectii.delete(id);
    const alese = [...stare.lectii].map((id) => L.gaseste(id)).filter(Boolean);
    rezumat.replaceChildren(
      alese.length
        ? h(
            'div',
            {},
            h('b', {}, alese.length === 1 ? 'Lecția aleasă: ' : `${alese.length} lecții alese: `),
            alese.map((l) => h('span', { class: 'chip lectie-aleasa', title: 'Apasă ca s-o scoți', onclick: () => (stare.lectii.delete(l.id), salveaza(), deseneaza()) }, `${l.titlu} ✕`)),
            h('button', { class: 'btn btn-sm btn-ghost', onclick: () => (stare.lectii.clear(), salveaza(), deseneaza()) }, 'Golește'),
            h('div', { class: 'muted small' }, 'Jocul va folosi doar exercițiile din aceste lecții (și întrebările profesorilor legate de ele).'),
          )
        : h('div', { class: 'muted' }, '👉 Nicio lecție aleasă: jocul amestecă întrebări din materiile bifate mai sus. Sau alege mai jos lecția predată, ca elevii s-o fixeze prin joc.'),
    );
    const cuLectii = lectiiPeMaterii(L, grade);
    // și materiile fără lecții pe capitole apar, ca să se vadă că există în jocuri
    const grupe = toate.map((m) => cuLectii.find((g) => g.subject === m) || { subject: m, nume: numePentru(m, grade), unitati: null });
    for (const g of cuLectii) if (!grupe.includes(g)) grupe.push(g);
    if (!materieActiva || !grupe.some((g) => g.subject === materieActiva)) materieActiva = (alese[0] && L.materieJoc(alese[0].subject)) || grupe[0]?.subject;
    materii.replaceChildren(
      ...grupe.map((g) => {
        const n = [...(g.unitati?.values() || [])].flat().filter((l) => stare.lectii.has(l.id)).length;
        return h('button', { class: `btn btn-sm ${g.subject === materieActiva ? 'btn-primary' : ''}`, title: eExtra(g.subject) ? 'Extracurricular' : null, onclick: () => ((materieActiva = g.subject), deseneaza()) }, eExtra(g.subject) ? '🌟 ' : '', g.nume, n ? ` (${n})` : '');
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
                ? `${g.nume} se studiază după programă din clasa a IV-a. Jocul are totuși întrebări ușoare de ${g.nume.toLowerCase()}, dacă e bifată la „Materii în joc”.`
                : `Pentru ${g.nume} nu avem încă lecțiile din programă împărțite pe capitole. Jocul pune întrebări din toată materia, dacă ${g.nume} e bifată la „Materii în joc”.`,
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
                  h('input', {
                    type: 'checkbox',
                    checked: stare.lectii.has(l.id),
                    onchange: (e) => (e.target.checked ? stare.lectii.add(l.id) : stare.lectii.delete(l.id), salveaza(), deseneaza()),
                  }),
                  h('span', {}, l.titlu),
                  nProf ? h('span', { class: 'badge info' }, `+${nProf} ale profesorilor`) : null,
                );
              }),
            ),
          )
        : [h('p', { class: 'muted' }, 'Nu avem încă lecții pentru această clasă.')]),
    );
  };

  const buton = (m) =>
        h(
          'button',
          {
            class: `btn btn-sm ${stare.materii.has(m) ? 'btn-primary' : ''}`,
            'aria-pressed': String(stare.materii.has(m)),
            onclick: () => {
              if (stare.materii.has(m)) {
                if (stare.materii.size > 1) stare.materii.delete(m);
              } else stare.materii.add(m);
              salveaza();
              deseneazaBife();
            },
          },
          stare.materii.has(m) ? '✓ ' : '',
          numePentru(m, grade),
        );
  const deseneazaBife = () =>
    bifeMaterii.replaceChildren(
      h(
        'div',
        { class: 'lectii-materii' },
        ...toate.filter((m) => !eExtra(m)).map(buton),
        h('button', { class: 'btn btn-sm btn-ghost', onclick: () => ((stare.materii = new Set(toate.filter((m) => !eExtra(m)))), salveaza(), deseneazaBife()) }, 'Toate din programă'),
      ),
      h('div', { class: 'lectii-materii', style: { marginTop: '6px', alignItems: 'center' } }, h('span', { class: 'muted small', style: { fontWeight: 800 } }, '🌟 Extracurricular:'), ...toate.filter(eExtra).map(buton)),
    );
  deseneazaBife();

  const sel = (valoare, optiuni, onchange) => h('select', { onchange: (e) => (onchange(e.target.value), salveaza()) }, optiuni.map(([v, t]) => h('option', { value: v, selected: v === valoare }, t)));

  const el = h(
    'section',
    { class: 'card' },
    h('div', { class: 'card-head' }, h('h2', {}, '📚 Ce exersăm azi?')),
    h(
      'div',
      { class: 'stack' },
      h(
        'div',
        { class: 'field-row' },
        h(
          'label',
          { class: 'field' },
          h('span', {}, 'Nivel'),
          sel(stare.nivel, [['normal', 'Normal'], ['recapitulare', 'Recapitulare (mai ușor, cu explicații)']], (v) => (stare.nivel = v)),
          h('small', { class: 'muted' }, 'La recapitulare: mai puține variante, numere mai mici, mai mult timp și explicația răspunsului corect.'),
        ),
        h(
          'label',
          { class: 'field' },
          h('span', {}, `Întrebările profesorilor${grade ? ` (${aleClasei.length} pentru clasa a ${['', 'I', 'II-a', 'III-a', 'IV-a'][grade]})` : ''}`),
          sel(
            stare.profesor,
            [
              ['amestecat', 'Amestecate cu ale jocului'],
              ['doar', 'Doar întrebările profesorilor'],
              ['fara', 'Fără întrebările profesorilor'],
            ],
            (v) => (stare.profesor = v),
          ),
        ),
      ),
      grade
        ? h(
            'div',
            { class: 'stack' },
            h('div', { class: 'field' }, h('span', {}, 'Materii în joc (când nu alegi o lecție anume)'), bifeMaterii),
            h('div', { class: 'field' }, h('span', {}, 'Lecția predată (opțional)'), rezumat, materii, continut),
          )
        : h('p', { class: 'muted' }, 'Lecțiile din programă sunt disponibile pentru clasele I–IV.'),
    ),
  );

  if (grade)
    catalogLectii()
      .then((cat) => ((L = cat), deseneaza()))
      .catch((ex) => rezumat.replaceChildren(h('div', { class: 'form-error' }, ex.message)));

  return {
    el,
    valori: () => ({ nivel: stare.nivel, profesor: stare.profesor, lectii: grade ? [...stare.lectii] : [], materii: [...stare.materii] }),
  };
}
