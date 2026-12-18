// Muzică și mișcare, clasa a II-a: Cântăm în gând (audiția interioară): cântecul ascuns, ghicim cântecul după ritm, auzim primul sunet în minte. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-cantam-in-gand', titlu: 'Cântăm în gând', icon: '🤫', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-auditia-interioara'] };
export const CAPITOLE = ['Pornim', 'Cântecul ascuns', 'Ghicim cântecul', 'Muzica din minte', 'Regula'];

const vers = (k, semn, w, y, bg) => [{ k: `${k}s`, e: semn, x: 90, y, m: 44 }, { k, w, box: true, bg, m: 24, x: 360, y }];
const CANTEC = (lum) => [
  ...vers('v1', '🔊', 'Bate vântul prin livadă,', 90, '#fde68a'),
  ...vers('v2', '🤫', 'Cad petale ca zăpadă,', 165, lum ? '#e9d5ff' : '#f1f5f9'),
  ...vers('v3', '🤫', 'Mierla cântă sus pe ram,', 240, lum ? '#e9d5ff' : '#f1f5f9'),
  ...vers('v4', '🔊', 'Și noi cântăm la geam!', 315, '#fde68a'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi învățăm ceva aproape fermecat: să cântăm fără voce, doar în gând.' },
  { c: 'C', poza: 'gandeste', t: 'Cum se poate cânta fără voce?' },
  { c: 'B', poza: 'bucuros', t: 'Cântecul merge mai departe în mintea ta. Auzi melodia și cuvintele, dar buzele tac. Muzicienii numesc asta audiție interioară, adică ascultare pe dinăuntru.', s: { obiecte: [{ k: 'cap', e: '🧠', x: 230, y: 170, m: 110 }, { k: 'nota', e: '🎶', x: 400, y: 120, m: 80 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul joc: cântecul ascuns. Versurile cu difuzor le cântăm cu voce tare. Versurile cu degetul pe buze le cântăm doar în gând.', s: { obiecte: CANTEC(false) } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum merge. Cântăm tare primul vers. Apoi tăcem și cântăm în gând versurile doi și trei. La versul patru, toți intrăm din nou cu voce tare.', s: { obiecte: CANTEC(true) } },
  { c: 'C', poza: 'bucuros', t: 'Am intrat odată cu colegii! Am cântat în gând la fel de repede ca ei.' },
  { c: 'B', poza: 'bucuros', t: 'Asta e tot secretul. Dacă în gând cântăm cu aceeași viteză, ne regăsim toți la același cuvânt.' },
  { c: 'B', q: { text: 'Ce înseamnă să cântăm în gând?', var: ['auzim cântecul în minte', 'uităm cântecul', 'cântăm foarte tare'], corect: 'auzim cântecul în minte', bine: 'Corect! Buzele tac, dar cântecul merge mai departe.', rau: 'Cântând în gând, auzim cântecul în minte, fără voce.' } },
  { c: 'B', q: { text: 'De ce intrăm toți deodată după versurile cântate în gând?', var: ['am păstrat aceeași viteză', 'am ghicit întâmplător', 'cineva a strigat'], corect: 'am păstrat aceeași viteză', bine: 'Bravo! Cântecul din mintea fiecăruia a mers la fel.', rau: 'Intrăm deodată pentru că am cântat în gând cu aceeași viteză.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea joc: bat din palme doar ritmul unui cântec cunoscut, fără cuvinte și fără melodie. Tu îl cânți în gând până îl recunoști.', s: { obiecte: rand([['p1', '👏'], ['p2', '👏'], ['p3', '👏'], ['p4', '👏'], ['p5', '👏']], 170, { m: 70 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am auzit în minte cuvintele: melc, melc, co-do-belc! E cântecul melcului!' },
  { c: 'B', q: { text: 'Când auzim doar ritmul bătut din palme, melodia o auzim...', var: ['în gând', 'la radio', 'deloc'], corect: 'în gând', bine: 'Corect! Mintea completează ce lipsește.', rau: 'Melodia o auzim în gând, cu ajutorul audiției interioare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cântatul în gând ne ajută și la început. Înainte să pornim, auzim în minte primul sunet. Așa nu pornim nici prea sus, nici prea jos.', s: { obiecte: [{ k: 'cap', e: '🧠', x: 312, y: 150, m: 110 }, { k: 'nota', w: 'Mai întâi îl aud în gând', box: true, m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acum: închide ochii și cântă în gând cântecul tău preferat. Unde urcă melodia? Unde e un sunet lung? Poți auzi totul fără niciun zgomot.' },
  { c: 'B', q: { text: 'Înainte să pornim un cântec, auzim în minte...', var: ['primul sunet', 'ce mâncăm la prânz', 'temele de mâine'], corect: 'primul sunet', bine: 'Bravo! Așa pornim toți de pe același sunet.', rau: 'Înainte să pornim, ne gândim la primul sunet al cântecului.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: putem cânta și în gând. Buzele tac, dar melodia și ritmul merg mai departe în minte, cu aceeași viteză.', s: { obiecte: [], card: { titlu: '⭐ Cântăm în gând', randuri: ['Buzele tac, cântecul merge în minte', 'Păstrăm aceeași viteză și intrăm deodată', 'Înainte să cântăm, auzim primul sunet în gând'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Când cântăm în gând, buzele tac, dar auzim melodia în minte și păstrăm aceeași viteză. Asta se numește audiție interioară.' });
  return [
    e('A cânta în gând se mai numește...', null, 'audiție interioară', ['solo', 'dirijat']),
    e('🤫 Degetul pe buze ne arată că...', 'Degetul pe buze ne arată că ce facem?', 'cântăm în gând', ['cântăm mai tare', 'plecăm acasă']),
    e('Când cântăm în gând, buzele...', null, 'tac', ['strigă', 'fluieră']),
    e('Ca să intrăm deodată după cântatul în gând, păstrăm...', null, 'aceeași viteză', ['ochii deschiși', 'altă melodie']),
    e('Am auzit doar ritmul bătut. Cântecul îl recunoaștem...', null, 'cântându-l în gând', ['privind pe geam', 'nicicum']),
    e('Înainte să pornim, auzim în minte...', null, 'primul sunet', ['ultimul cântec', 'clopoțelul']),
  ];
}
