// Limba și literatura română, clasa a IV-a: notăm ce este important dintr-un scurt text de informare ASCULTAT –
// de ce luăm notițe (nu putem reasculta, memoria scapă detalii); înainte: aflăm tema și pregătim foaia cu titlu și
// întrebări; în timp ce ascultăm: scriem scurt, doar cuvinte-cheie, numerele cu cifre, numele proprii cu literă mare,
// prescurtări cunoscute, liniuțe; nu notăm salutul sau ce nu ține de temă; după: recitim, completăm, întrebăm
// politicos ce nu am auzit și povestim textul din notițe. Merge mai departe de cl3-cuvinte-cheie.
// Texte de informare originale: „Delta Dunării” (sud-estul României, trei brațe: Chilia, Sulina, Sfântu Gheorghe,
// peste 300 de specii de păsări, pelicanul) și „Albinele” (o singură regină, lucrătoarele adună nectar și fac
// mierea). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-notam-ce-e-important', titlu: 'Notăm ce este important dintr-un text audiat', icon: '📝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-notam-ce-e-important'] };
export const CAPITOLE = ['Pornim', 'Înainte să ascultăm', 'Cum scriem notițele', 'După ascultare', 'Regula'];

// radioul din stânga și foaia de notițe din dreapta (titlu + rânduri)
const RADIO = { k: 'radio', e: '📻', l: 'ascultăm', x: 95, y: 120, m: 70 };
const foaie = (titlu, randuri) => [
  RADIO,
  { k: 'ft', w: titlu, box: true, bg: '#fde68a', m: 22, x: 390, y: 50 },
  ...coloanaCuv(randuri.map((r, i) => [`n${i}`, r]), 110, { m: 18, bg: '#fefce8' }, 56, 390),
];
const DELTA = ['Unde? sud-estul României', 'Dunărea ➜ Marea Neagră', '3 brațe: Chilia, Sulina, Sf. Gheorghe', 'păsări: peste 300 de feluri, pelicanul', 'oamenii merg cu barca'];
const INTREBARI = ['Unde se află?', 'Ce o face specială?', 'Cine trăiește acolo?'];
const ALBINE = ['stupul: mii de albine', '1 regină: depune ouăle', 'lucrătoarele: nectar ➜ miere'];
const SFATURI = [
  { k: 'a1', w: 'cuvinte-cheie, nu propoziții', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 120 },
  { k: 'a2', w: 'numerele cu cifre: 300', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 185 },
  { k: 'a3', w: 'numele proprii cu literă mare', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 250 },
  { k: 'a4', w: 'prescurtări cunoscute: Sf., nr., km', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 315 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut am găsit cuvintele-cheie într-un text citit. Azi le notăm dintr-un text pe care îl ascultăm: o emisiune la radio, prezentarea unui ghid sau explicațiile de la o oră.' },
  { c: 'C', poza: 'gandeste', t: 'Dar când ascult, cuvintele trec repede. Nu apuc să scriu tot!' },
  { c: 'B', poza: 'bucuros', t: 'Nici nu trebuie să scrii tot! Notițele sunt însemnări scurte, doar cu ce este important. Din ele îți amintești apoi tot textul.', s: { obiecte: [{ k: 'em', e: '👂', x: 200, y: 150, m: 90 }, { k: 'em2', e: '📝', x: 424, y: 150, m: 90 }, { k: 'def', w: 'NOTIȚELE = însemnări scurte cu ce e important', box: true, bg: '#fde68a', m: 21, x: 312, y: 300 }] } },

  // Înainte să ascultăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte să asculți, află despre ce va fi textul. Azi, la radio: Delta Dunării. Pregătește foaia: scrie titlul și întrebările la care vrei răspuns.', s: { obiecte: foaie('Delta Dunării', INTREBARI) } },
  { c: 'B', q: { text: 'Ce scrii pe foaie înainte să asculți?', rostit: null, var: ['titlul și câteva întrebări', 'tot textul', 'nimic'], corect: 'titlul și câteva întrebări', bine: 'Bravo! Întrebările îți arată ce să cauți când asculți. Așa știi ce e important.', rau: 'Textul încă nu l-ai auzit. Scrii titlul și câteva întrebări: ele îți arată ce să cauți.' } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă. Delta Dunării se află în sud-estul României. Aici, Dunărea se varsă în Marea Neagră prin trei brațe: Chilia, Sulina și Sfântu Gheorghe.', s: { obiecte: [{ ...RADIO, lumina: true }, { k: 'ft', w: 'Delta Dunării', box: true, bg: '#fde68a', m: 22, x: 390, y: 50 }] } },
  { c: 'B', poza: 'arata', t: 'În deltă trăiesc peste trei sute de feluri de păsări, printre care și pelicanul. Mulți oameni de aici merg cu barca, nu cu mașina.' },

  // Cum scriem notițele
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce notăm? Răspunsurile la întrebările noastre: locuri, nume, numere. Le scriem scurt, fără propoziții întregi.', s: { obiecte: foaie('Delta Dunării', DELTA.slice(0, 1)) } },
  { c: 'B', q: { text: 'Ai auzit: Delta Dunării se află în sud-estul României. Ce notezi?', rostit: null, var: ['sud-estul României', 'se află', 'aici'], corect: 'sud-estul României', bine: 'Corect! Asta răspunde la întrebarea unde. Cuvintele se află nu aduc nicio informație nouă.', rau: 'Caută răspunsul la întrebarea unde: în sud-estul României. Asta notăm.' } },
  { c: 'B', poza: 'arata', t: 'Numerele le scriem cu cifre, iar numele proprii cu literă mare. Cuvintele lungi și cunoscute le putem prescurta, ca Sfântu, scris cu un punct după primele două litere.', s: { obiecte: foaie('Delta Dunării', DELTA.slice(0, 3)) } },
  { c: 'B', q: { text: 'Ce notezi despre păsările din deltă?', rostit: null, var: ['câte feluri și pelicanul', 'cuvintele printre care', 'cuvintele trăiesc aici'], corect: 'câte feluri și pelicanul', bine: 'Bravo! Ai păstrat numărul, cu cifre, și numele unei păsări. Printre care și trăiesc aici nu spun nimic singure.', rau: 'Ce e important despre păsări? Câte feluri sunt și ce pasăre a fost numită: peste trei sute de feluri, pelicanul.' }, s: { obiecte: foaie('Delta Dunării', DELTA) } },
  { c: 'B', poza: 'arata', t: 'Ține minte câteva sfaturi pentru notițe rapide. Le vezi pe tablă.', s: { obiecte: SFATURI } },
  { c: 'C', poza: 'bucuros', t: 'Notițele mele încap în cinci rânduri, dar tot textul despre deltă e acolo!', s: { obiecte: foaie('Delta Dunării', DELTA) } },

  // După ascultare
  { cap: 3, c: 'B', poza: 'arata', t: 'Imediat după ascultare, recitim notițele și completăm ce am scris în grabă. Dacă ne lipsește ceva, întrebăm politicos: Puteți repeta, vă rog, numele brațelor?', s: { obiecte: cu(foaie('Delta Dunării', DELTA), 'n2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Verificăm notițele așa: putem povesti textul doar din ele? Încearcă tu.' },
  { c: 'C', poza: 'gandeste', t: 'Delta Dunării este în sud-estul României. Acolo, Dunărea se varsă în Marea Neagră prin trei brațe. Trăiesc peste trei sute de feluri de păsări, ca pelicanul, iar oamenii merg cu barca.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Din cinci rânduri scurte ai refăcut tot textul. Asta înseamnă notițe bune.' },
  { c: 'B', q: { text: 'La început, prezentatorul a spus: Bună dimineața, dragi ascultători! Notăm asta?', rostit: null, var: ['nu, nu e despre deltă', 'da, e primul lucru auzit'], corect: 'nu, nu e despre deltă', bine: 'Corect! Salutul e politicos, dar nu e o informație despre temă. Nu îl notăm.', rau: 'Salutul nu ne spune nimic despre deltă. Notăm doar ce ține de temă.' } },
  { c: 'B', poza: 'arata', t: 'Încă un text scurt. Ascultă: Într-un stup trăiesc mii de albine. Fiecare familie are o singură regină, care depune ouăle. Albinele lucrătoare adună nectar din flori și fac din el mierea.', s: { obiecte: foaie('Albinele', []) } },
  { c: 'B', q: { text: 'Ce notezi despre regină?', rostit: null, var: ['o regină, depune ouăle', 'fiecare familie are', 'o albină frumoasă'], corect: 'o regină, depune ouăle', bine: 'Bravo! Câte regine sunt și ce face regina: asta e important.', rau: 'Important este câte regine sunt și ce face: o singură regină, care depune ouăle.' }, s: { obiecte: foaie('Albinele', ALBINE.slice(0, 2)) } },
  { c: 'B', poza: 'bucuros', t: 'Iar despre lucrătoare notăm ce fac: adună nectar și fac miere. Săgeata de pe tablă arată ce iese din nectar. Iată notițele complete!', s: { obiecte: foaie('Albinele', ALBINE) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum notăm ce este important dintr-un text ascultat.', s: { obiecte: [], card: { titlu: '⭐ Notițele', randuri: ['Înainte: titlul și întrebările pe foaie.', 'Scriem scurt, doar cuvintele-cheie.', 'Numerele cu cifre, numele cu literă mare.', 'Nu notăm ce nu ține de temă.', 'După: recitim, completăm și povestim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Notăm scurt doar ce răspunde la întrebările despre temă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Când asculți un text de informare, ce notezi?', null, 'doar ce este important', ['fiecare cuvânt', 'doar primul rând']),
    e('Ai auzit: Vulpea trăiește în pădure și se hrănește cu șoareci. Ce notezi?', null, 'vulpea: pădure, șoareci', ['trăiește și se', 'o vulpe frumoasă']),
    e('Ai auzit: Vârful muntelui are două mii cinci sute de metri. Ce număr notezi?', null, 2500, [250, 25000], 'Numerele le scriem cu cifre. Ascultă atent: mii, sute.'),
    e('Prezentatorul spune: Bună seara, dragi ascultători! Notezi asta?', null, 'nu, nu e o informație', ['da, e la început'], 'Salutul nu spune nimic despre temă.'),
    e('Nu ai auzit bine un nume. Ce faci?', null, 'întrebi politicos', ['inventezi unul', 'rupi foaia'], 'Poți spune: Puteți repeta, vă rog?'),
    e('Cum scrii în notițe numele unui oraș, al unui râu sau al unei persoane?', null, 'cu literă mare', ['cu literă mică', 'nu le scrii']),
  ];
}
