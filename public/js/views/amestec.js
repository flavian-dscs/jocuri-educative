// 🔁 Amestecul săptămânii (Ș2): butonul de pe pagina clasei și fereastra cu lecțiile alese și motivul fiecăreia.
// Lecțiile le alege serverul (server/amestec.js); jocul le primește pe drumul obișnuit: alegerea „Ce exersăm azi?”
// (jocuri:alegeri:<clasa>), citită de pagina jocului și trimisă jocului în jocuri:mod-intrebari.
import { api } from '../api.js';
import { h, modal, toast } from '../ui.js';

function go(path) {
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

const eVineri = () => new Date().getDay() === 5;
// jocurile care pun întrebări din lecțiile alese (ca „▶ Exersează” din raport): fără cele cu întrebările lor și fără cele
// legate de o singură materie
const FARA = ['tari-orase', 'spanzuratoarea', 'atelierul-logicii', 'matematica-aventurilor', 'academia-cuvintelor'];
export const jocuriAmestec = (games) => games.filter((g) => g.family === 'copilarie' && !FARA.includes(g.id));
const IMPLICIT = 'escape-classroom'; // joc cu toată clasa
const CHEIE_JOC = 'jocuri:amestec-joc';

const SURSA = {
  predata: 'lecție predată la clasă',
  jocuri: 'lucrată cu clasa în jocuri sau teme',
  planificare: 'după planificarea calendaristică',
  raport: 'din „Ce le e greu elevilor”',
};

/** Rândul de pe pagina clasei: butonul și, vinerea, îndemnul (fără presiune). */
export function amestecRand(c, games, { disabled = false, title = '' } = {}) {
  const vineri = eVineri();
  return h(
    'div',
    { class: `amestec-rand ${vineri ? 'vineri' : ''}` },
    h('button', { class: `btn ${vineri ? 'btn-primary' : ''}`, disabled, title: title || null, onclick: () => amestecFereastra(c, games) }, '🔁 Amestecul săptămânii'),
    h(
      'span',
      { class: 'muted small' },
      vineri ? h('b', {}, '🗓️ Vineri e ziua amestecului. ') : null,
      'Un joc de recapitulare din lecțiile de acum o săptămână, de acum 3 săptămâni și de acum 2 luni, plus cele la care clasa a greșit des.',
    ),
  );
}

function randLectie(l) {
  return h(
    'div',
    { class: 'amestec-lectie' },
    h('div', {}, h('div', { class: 'titlu' }, l.titlu), h('div', { class: 'muted small' }, `${l.materie_nume} · ${SURSA[l.sursa] || ''}${l.procent != null ? ` · ${l.procent}% răspunsuri corecte la clasă` : ''}`)),
    // motivul e titlul grupei; pe rând: vechimea lecțiilor care completează amestecul și „le-a fost greu” ca al doilea motiv
    h('div', { class: 'amestec-semne' }, l.motiv === 'mai-demult' ? h('span', { class: 'badge info' }, l.eticheta) : null, l.greu && l.motiv !== 'greu' ? h('span', { class: 'badge warn' }, 'le-a fost greu') : null),
  );
}

/** Fereastra: de ce e fiecare lecție în amestec, alegerea jocului, apoi pagina jocului (cine e prezent). */
export async function amestecFereastra(c, games) {
  let a;
  try {
    a = await api.get(`/classes/${c.id}/amestec`);
  } catch (e) {
    return toast(e.message, 'error');
  }
  const lista = jocuriAmestec(games);
  let joc = lista.find((g) => g.id === localStorage.getItem(CHEIE_JOC)) || lista.find((g) => g.id === IMPLICIT) || lista[0];
  const jocuriBox = h('div', { class: 'joc-alege' });
  const deseneazaJocuri = () =>
    jocuriBox.replaceChildren(
      ...lista.map((g) =>
        h(
          'button',
          { class: `btn ${g === joc ? 'btn-primary' : ''}`, 'aria-pressed': String(g === joc), onclick: () => ((joc = g), deseneazaJocuri()) },
          `${g.icon} ${g.title}${g.mode === 'clasa' ? ' · toată clasa' : ''}`,
        ),
      ),
    );
  deseneazaJocuri();

  const grupe = a.grupe.filter((g) => g.n);
  const pornire = () => {
    const k = `jocuri:alegeri:${c.id}`;
    let vechi = {};
    try {
      vechi = JSON.parse(localStorage.getItem(k) || '{}') || {};
    } catch {}
    const titluri = Object.fromEntries(a.lectii.map((l) => [l.id, { titlu: l.titlu, materie: l.materie }]));
    localStorage.setItem(
      k,
      JSON.stringify(
        a.rezerva
          ? { nivel: 'normal', profesor: 'amestecat', ...vechi, sursa: 'materii', amestec: null }
          : { nivel: 'normal', profesor: 'amestecat', ...vechi, sursa: 'lectie', lectii: a.lectii.map((l) => l.id), titluri, amestec: a.azi },
      ),
    );
    localStorage.setItem(CHEIE_JOC, joc.id);
    m.close();
    go(`/clasa/${c.id}/joaca/${joc.id}`);
  };

  const m = modal({
    title: '🔁 Amestecul săptămânii',
    wide: true,
    body: h(
      'div',
      { class: 'stack amestec' },
      h(
        'p',
        { class: 'muted' },
        'Lecțiile revin la distanță: cele de acum o săptămână, de acum 3 săptămâni și de acum 2 luni, plus cele la care clasa a greșit des. În joc, întrebările vin pe rând din toate, amestecate pe materii: așa se țin minte mai bine.',
      ),
      a.mesaj ? h('div', { class: 'aviz' }, a.mesaj) : null,
      a.rezerva
        ? null
        : h(
            'div',
            { class: 'amestec-rezumat' },
            h('b', {}, `${a.lectii.length} lecții din ${a.materii === 1 ? 'o materie' : `${a.materii} materii`}: `),
            grupe.map((g) => h('span', { class: `badge ${g.motiv === 'greu' ? 'warn' : 'info'}` }, `${g.n} · ${g.eticheta}`)),
          ),
      ...(a.rezerva
        ? []
        : grupe.map((g) =>
            h(
              'div',
              { class: 'amestec-grupa' },
              h('h3', {}, `${g.motiv === 'greu' ? '🎯' : '📅'} ${g.eticheta[0].toUpperCase()}${g.eticheta.slice(1)} (${g.n})`),
              a.lectii.filter((l) => l.motiv === g.motiv).map(randLectie),
            ),
          )),
      h('div', { class: 'field' }, h('span', {}, 'Cu ce joc?'), jocuriBox),
      h('p', { class: 'muted small' }, 'Pe pagina jocului alegeți nivelul și cine e prezent; lecțiile amestecului sunt deja bifate și le puteți schimba.'),
    ),
    actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), h('button', { class: 'btn btn-accent', onclick: pornire }, '▶ Mai departe')],
  });
}
