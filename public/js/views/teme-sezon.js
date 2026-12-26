// Panoul administratorului: temele de sezon (decorul animat) pentru toată platforma.
import { api } from '../api.js';
import { h, card, pageHead, toast } from '../ui.js';

const TEME = [
  ['iarna', '❄', 'Iarna', 'ninsoare', '1 decembrie – sfârșitul lui februarie'],
  ['primavara', '🌼', 'Primăvara', 'flori și fluturi care cad ușor', '1 martie – 31 mai'],
  ['martisor', '🌸', 'Mărțișorul', 'flori și inimioare', '1 – 8 martie (în locul primăverii)'],
  ['iunie', '🎈', '1 Iunie', 'baloane care urcă', '31 mai – 2 iunie (în locul verii)'],
  ['vara', '🦋', 'Vara', 'fluturi, floarea-soarelui și soare care urcă', '1 iunie – 31 august'],
  ['toamna', '🍁', 'Toamna', 'frunze care cad', '1 septembrie – 30 noiembrie'],
];

export async function temePagina() {
  let s = await api.get('/tema-sezon');
  const corp = h('div');
  const salveaza = async (nou) => {
    s = await api.put('/platform/tema-sezon', nou);
    dispatchEvent(new CustomEvent('teme-sezon', { detail: s })); // se vede imediat și în această filă
    toast(s.mod === 'oprit' ? 'Temele de sezon sunt oprite pentru toți.' : 'Gata, tema a fost schimbată.');
    arata();
  };
  const optiune = (val, titlu, text) =>
    h('label', { class: `tema-mod ${s.mod === val ? 'ales' : ''}` },
      h('input', { type: 'radio', name: 'mod', checked: s.mod === val, onchange: () => salveaza({ ...s, mod: val }) }),
      h('span', {}, h('b', {}, titlu), h('div', { class: 'muted small' }, text)));
  function arata() {
    corp.replaceChildren(
      card('Cum arată platforma', h('div', { class: 'stack' },
        optiune('auto', '📅 După calendar (recomandat)', 'Fiecare anotimp are decorul lui și se schimbă singur. Mai jos puteți opri anumite teme.'),
        optiune('oprit', '⛔ Oprite pentru toți', 'Nicio animație, pe niciun calculator, până le porniți din nou.'),
        h('div', { class: 'tema-mod' + (TEME.some(([id]) => id === s.mod) ? ' ales' : '') },
          h('span', {}, h('b', {}, '📌 Mereu aceeași temă'), h('div', { class: 'muted small' }, 'Alegeți una și rămâne așa, oricare ar fi data:'),
            h('div', { class: 'actions', style: { marginTop: '8px' } }, TEME.map(([id, ic, nume]) =>
              h('button', { class: `btn btn-sm ${s.mod === id ? 'btn-primary' : ''}`, onclick: () => salveaza({ ...s, mod: id }) }, `${ic} ${nume}`))))),
      )),
      card('Temele, pe rând', h('div', { class: 'stack' },
        h('p', { class: 'muted small', style: { margin: 0 } }, s.mod === 'auto' ? 'Bifa arată ce teme apar „după calendar”. Debifează o temă ca să n-o mai arăți; în perioada ei nu va fi niciun decor (sau, pentru zilele speciale, decorul anotimpului).' : 'Bifele contează doar la „După calendar”.'),
        ...TEME.map(([id, ic, nume, ce, cand]) => {
          const pornita = !s.oprite.includes(id);
          return h('div', { class: 'tema-rand' },
            h('label', { class: 'tema-bifa' },
              h('input', { type: 'checkbox', checked: pornita, disabled: s.mod !== 'auto', onchange: () => salveaza({ ...s, oprite: pornita ? [...s.oprite, id] : s.oprite.filter((x) => x !== id) }) }),
              h('span', { class: 'tema-ic' }, ic),
              h('span', {}, h('b', {}, nume), h('div', { class: 'muted small' }, `${cand} · ${ce}`))),
            h('a', { class: 'btn btn-sm', href: `/?sezon=${id}`, target: '_blank', rel: 'noopener' }, '👁 Vezi cum arată'));
        }),
      )),
      h('p', { class: 'muted small' }, 'Pe fiecare calculator, butonul rotund din colțul din dreapta jos oprește decorul doar acolo (de exemplu pe o tablă mai lentă). Animația nu apare nici pe calculatoarele setate pentru „mișcare redusă”.'),
    );
  }
  arata();
  return h('div', {}, pageHead('Teme de sezon', { sub: 'Decorul animat al platformei: ninsoare iarna, frunze toamna, flori primăvara, fluturi vara. Se aplică tuturor: profesori, elevi și părinți.' }), corp);
}
