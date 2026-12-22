// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Cum cânt frumos: poziția corpului, respirația și vocea. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-vocea-mea', titlu: 'Cum cânt frumos: poziția corpului, respirația și vocea', icon: '🎤', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-vocea-mea'] };
export const CAPITOLE = ['Pornim', 'Stăm drept', 'Respirăm', 'Încălzim vocea', 'Regula'];

const VOCALE = randCuv([['a', 'aaa'], ['e', 'eee'], ['i', 'iii']], 150, { m: 44 });
const SILABE = randCuv([['ma', 'maaa'], ['me', 'meee'], ['mi', 'miii']], 150, { m: 44 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi învățăm cum cântăm frumos, cu vocea noastră.', s: { obiecte: [{ k: 'cant', e: '🎤', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca să cânt frumos, trebuie să cânt tare?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Cântăm frumos când stăm drept, respirăm liniștit și cântăm cu vocea noastră firească, fără să strigăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, corpul. Stăm drepți, ca un copac. Umerii sunt lăsați jos, liniștiți. Picioarele stau pe podea.', s: { obiecte: rand([['copac', '🌳', 'drept'], ['copil', '🧍', 'umeri jos']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă stăm pe scaun, stăm cu spatele drept, nu cocoșați. Așa vocea iese ușor.', s: { obiecte: [{ k: 'scaun', e: '🪑', l: 'spatele drept', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum stăm când cântăm?', var: ['drepți, cu umerii liniștiți', 'cocoșați', 'întinși pe jos'], corect: 'drepți, cu umerii liniștiți', bine: 'Corect! Drepți ca un copac.', rau: 'Când cântăm, stăm drepți, cu umerii lăsați jos.' }, s: { obiecte: [{ k: 'copil', e: '🧍', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum respirăm. Tragem aer pe nas, ușor, ca și cum am mirosi o floare.', s: { obiecte: [{ k: 'floare', e: '🌷', l: 'miros floarea', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Apoi lăsăm aerul să iasă încet pe gură, ca și cum am sufla ușor într-o păpădie.', s: { obiecte: [{ k: 'papadie', e: '🌬️', l: 'suflu ușor', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Miros floarea, suflu în păpădie. E ușor!' },
  { c: 'B', q: { text: 'Cum tragem aerul înainte să cântăm?', var: ['ușor, pe nas', 'repede, cu zgomot', 'nu respirăm'], corect: 'ușor, pe nas', bine: 'Bravo! Ușor, ca și cum am mirosi o floare.', rau: 'Tragem aer ușor, pe nas, ca la mirosul unei flori.' }, s: { obiecte: [{ k: 'floare', e: '🌷', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încălzim vocea. Cântă cu mine, lung și ușor: aaa, eee, iii.', s: { obiecte: VOCALE } },
  { c: 'B', poza: 'arata', t: 'Acum cu silabe: maaa, meee, miii. Gura se deschide frumos, ca să se audă clar.', s: { obiecte: SILABE } },
  { c: 'B', q: { text: 'Încălzim vocea cântând...', var: ['maaa, meee, miii', 'strigând cât putem', 'cu gura închisă'], corect: 'maaa, meee, miii', bine: 'Corect! Ușor și clar: maaa, meee, miii.', rau: 'Încălzim vocea ușor, cu silabe: maaa, meee, miii.' }, s: { obiecte: SILABE } },
  { c: 'B', poza: 'arata', t: 'Când cântăm cuvinte, le spunem clar, ca toată lumea să le înțeleagă. Asta se numește dicție.', s: { obiecte: [{ k: 'gura', e: '👄', l: 'clar', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum spunem cuvintele când cântăm?', var: ['clar', 'mormăit', 'în gând'], corect: 'clar', bine: 'Bravo! Cuvintele clare se înțeleg ușor.', rau: 'Spunem cuvintele clar, ca să fie înțelese.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, în fața oglinzii: stai drept, miroase floarea, apoi cântă maaa, meee, miii.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: stăm drept, respirăm liniștit, cântăm clar și fără să strigăm.', s: { obiecte: [], card: { titlu: '⭐ Cânt frumos', randuri: ['Stau drept, umerii jos', 'Miros floarea, suflu ușor', 'Cânt clar, fără să strig'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stăm drept, respirăm ușor pe nas și cântăm clar, fără să strigăm.' });
  return [
    e('Când cântăm, stăm...', null, 'drepți', ['cocoșați', 'culcați']),
    e('🌷 Tragem aer ușor, ca atunci când...', 'Tragem aer ușor, ca atunci când...', 'mirosim o floare', ['fugim', 'strigăm']),
    e('🌬️ Aerul iese...', 'Aerul iese...', 'încet, ușor', ['cu un strigăt', 'deloc']),
    e('Cântăm frumos când...', null, 'nu strigăm', ['strigăm tare', 'ținem gura închisă']),
    e('Încălzim vocea cu...', null, 'aaa, eee, iii', ['țipete', 'tuse']),
    e('Spunem cuvintele cântecului...', null, 'clar', ['mormăit', 'în gând']),
    e('Umerii, când cântăm, stau...', null, 'lăsați jos', ['ridicați la urechi', 'strânși']),
    e('Pe scaun, spatele stă...', null, 'drept', ['cocoșat', 'întors']),
  ];
}
