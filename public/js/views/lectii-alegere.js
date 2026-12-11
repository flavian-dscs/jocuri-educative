// Înainte de joc: lecția (lecțiile) predată, nivelul și întrebările profesorilor.
import { h } from '../ui.js';
import { catalogLectii, lectiiPeMaterii } from '../lectii.js';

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
  const salveaza = () => localStorage.setItem(cheie(cls.id), JSON.stringify({ ...stare, lectii: [...stare.lectii] }));
  const aleClasei = profQuestions.filter((q) => q.grade === grade);

  let L = null;
  let materieActiva = null;
  const rezumat = h('div', { class: 'lectii-rezumat' });
  const materii = h('div', { class: 'lectii-materii' });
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
        : h('div', { class: 'muted' }, '👉 Nicio lecție aleasă: jocul amestecă întrebări din toate materiile clasei. Alege mai jos lecția predată, ca elevii s-o fixeze prin joc.'),
    );
    const grupe = lectiiPeMaterii(L, grade);
    if (!materieActiva || !grupe.some((g) => g.subject === materieActiva)) materieActiva = (alese[0] && L.materieJoc(alese[0].subject)) || grupe[0]?.subject;
    materii.replaceChildren(
      ...grupe.map((g) => {
        const n = [...g.unitati.values()].flat().filter((l) => stare.lectii.has(l.id)).length;
        return h('button', { class: `btn btn-sm ${g.subject === materieActiva ? 'btn-primary' : ''}`, onclick: () => ((materieActiva = g.subject), deseneaza()) }, g.nume, n ? ` (${n})` : '');
      }),
    );
    const g = grupe.find((x) => x.subject === materieActiva);
    continut.replaceChildren(
      ...(g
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
      grade ? h('div', { class: 'stack' }, rezumat, materii, continut) : h('p', { class: 'muted' }, 'Lecțiile din programă sunt disponibile pentru clasele I–IV.'),
    ),
  );

  if (grade)
    catalogLectii()
      .then((cat) => ((L = cat), deseneaza()))
      .catch((ex) => rezumat.replaceChildren(h('div', { class: 'form-error' }, ex.message)));

  return {
    el,
    valori: () => ({ nivel: stare.nivel, profesor: stare.profesor, lectii: grade ? [...stare.lectii] : [] }),
  };
}
