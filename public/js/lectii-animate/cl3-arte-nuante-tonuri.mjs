// Arte vizuale și abilități practice, clasa a III-a: nuanțele (o culoare cu puțin din alta), tonurile
// (culoare cu alb sau cu negru) și griurile neutre (alb cu negru) și colorate (gri cu puțină culoare). Profesor: Penso.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-nuante-tonuri', titlu: 'Nuanțe, tonuri și griuri', icon: '🎨', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-nuante-tonuri-griuri'] };
export const CAPITOLE = ['Pornim', 'Nuanțele', 'Tonurile', 'Griurile', 'Regula'];

// o pată de culoare: un cartonaș colorat, cu numele scris pe el
const pata = (k, w, bg, x, y, c = '#ffffff', m = 22) => ({ k, w, box: true, bg, c, m, x, y });
const INCHIS = '#1f2937';
const NUANTE = [pata('vg', 'verde gălbui', '#84cc16', 130, 160, INCHIS), pata('v', 'verde', '#16a34a', 312, 160), pata('va', 'verde albăstrui', '#0f766e', 494, 160)];
// scara de tonuri a albastrului, de la deschis la închis
const TONURI = [['t1', 'bleu', '#bfdbfe', INCHIS], ['t2', 'deschis', '#60a5fa', INCHIS], ['t3', 'albastru', '#2563eb'], ['t4', 'închis', '#1e3a8a'], ['t5', 'bleumarin', '#172554']]
  .map(([k, w, bg, c], i) => pata(k, w, bg, 72 + i * 120, 160, c));
const GRI = [pata('g1', 'gri deschis', '#e5e7eb', 130, 120, INCHIS), pata('g2', 'gri', '#9ca3af', 312, 120, INCHIS), pata('g3', 'gri închis', '#4b5563', 494, 120)];
const GRI_COLORAT = [pata('c1', 'gri albăstrui', '#94a3b8', 130, 280, INCHIS), pata('c2', 'gri verzui', '#a3b1a0', 312, 280, INCHIS), pata('c3', 'gri rozaliu', '#c4a8ad', 494, 280, INCHIS)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Cu doar câteva tuburi de culoare, pictorii obțin sute de culori. Azi aflăm cum: prin nuanțe, tonuri și griuri.' },
  { c: 'C', poza: 'gandeste', t: 'Sute de culori din câteva tuburi? Cum se poate?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O nuanță se obține când amestecăm o culoare cu puțin dintr-o altă culoare. Culoarea de bază rămâne cea mai multă, dar se schimbă puțin.', s: { obiecte: [NUANTE[1]] } },
  { c: 'B', poza: 'arata', t: 'Verdele cu puțin galben devine verde gălbui, ca frunza tânără. Verdele cu puțin albastru devine verde albăstrui, ca bradul. Amândouă sunt nuanțe de verde.', s: { obiecte: NUANTE } },
  { c: 'B', q: { text: 'Verde cu puțin galben dă...', var: ['verde gălbui', 'violet', 'gri'], corect: 'verde gălbui', bine: 'Corect! E tot verde, dar cu o umbră de galben.', rau: 'Verdele cu puțin galben rămâne verde, dar devine verde gălbui.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci roșul cu puțin galben e un roșu portocaliu, ca o flacără!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tonul ne spune cât de deschisă sau de închisă este o culoare. Dacă adăugăm alb, obținem tonuri deschise. Dacă adăugăm negru, obținem tonuri închise.', s: { obiecte: [...TONURI, { k: 'alb', w: 'cu alb', m: 22, x: 132, y: 240 }, { k: 'negru', w: 'cu negru', m: 22, x: 492, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'Din albastru obținem bleu, cu mult alb, și bleumarin, cu puțin negru. Așa se formează o scară întreagă de tonuri, de la cel mai deschis la cel mai închis.', s: { obiecte: TONURI } },
  { c: 'B', poza: 'arata', t: 'Negrul îl punem foarte puțin, cu vârful pensulei, pentru că e foarte puternic. Albul îl putem pune mai mult. Pornim mereu de la culoare și adăugăm câte puțin.' },
  { c: 'B', q: { text: 'Ce adăugăm ca să obținem un ton deschis?', var: ['alb', 'negru', 'maro'], corect: 'alb', bine: 'Bravo! Albul deschide culoarea.', rau: 'Tonurile deschise le obținem adăugând alb. Negrul închide culoarea.' } },
  { c: 'B', q: { text: 'Rozul este un ton deschis de...', var: ['roșu', 'verde', 'albastru'], corect: 'roșu', bine: 'Corect! Roșu cu mult alb dă roz.', rau: 'Rozul se obține din roșu amestecat cu alb.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Griul neutru se obține amestecând albul cu negrul. Cu mai mult alb iese un gri deschis, cu mai mult negru, un gri închis. Griul neutru nu are nicio culoare în el.', s: { obiecte: GRI } },
  { c: 'B', poza: 'arata', t: 'Griul colorat are în el o umbră de culoare: gri albăstrui, gri verzui, gri rozaliu. Îl obținem adăugând în gri puțină culoare.', s: { obiecte: [...GRI, ...GRI_COLORAT] } },
  { c: 'B', poza: 'arata', t: 'Încă un secret de pictor: dacă amesteci două culori aflate față în față pe roata culorilor, de exemplu roșu cu verde, și adaugi alb, obții și așa un gri colorat.', s: { obiecte: [pata('r', 'roșu', '#dc2626', 130, 160), { k: 'plus', w: '+', m: 40, x: 221, y: 160 }, pata('v', 'verde', '#16a34a', 312, 160), { k: 'eg', w: '+ alb =', m: 30, x: 403, y: 160 }, pata('rez', 'gri colorat', '#a8a29e', 524, 160, INCHIS)] } },
  { c: 'C', poza: 'gandeste', t: 'Unde folosesc griurile colorate?' },
  { c: 'B', poza: 'arata', t: 'Pentru nori de ploaie, pietre, ziduri vechi și ceață. Un cer de toamnă pictat cu griuri colorate pare adevărat și plin de viață.', s: { obiecte: coloanaCuv([['u1', 'Nori de ploaie'], ['u2', 'Pietre și ziduri vechi'], ['u3', 'Ceață de toamnă']], 110, { bg: '#e2e8f0' }, 80) } },
  { c: 'B', q: { text: 'Din ce obținem griul neutru?', var: ['alb și negru', 'roșu și galben', 'albastru și alb'], corect: 'alb și negru', bine: 'Bravo! Albul cu negrul dau griul neutru.', rau: 'Griul neutru se obține din alb amestecat cu negru.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: schimbând culoarea puțin câte puțin, din câteva tuburi obții o paletă întreagă.', s: { obiecte: [], card: { titlu: '⭐ Nuanțe, tonuri, griuri', randuri: ['Nuanța: o culoare cu puțin din altă culoare', 'Ton deschis: culoare cu alb', 'Ton închis: culoare cu puțin negru', 'Gri neutru: alb amestecat cu negru', 'Gri colorat: gri cu puțină culoare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Nuanța: culoare cu puțin din altă culoare. Tonul: culoare cu alb sau cu negru. Griul neutru: alb cu negru. Griul colorat: gri cu puțină culoare.' });
  return [
    e('Verde cu puțin albastru dă...', null, 'verde albăstrui', ['roșu', 'gri neutru']),
    e('O culoare amestecată cu alb dă un ton...', null, 'deschis', ['închis', 'neutru']),
    e('O culoare amestecată cu puțin negru dă un ton...', null, 'închis', ['deschis', 'cald']),
    e('Alb amestecat cu negru dă...', null, 'gri neutru', ['verde', 'roz']),
    e('Bleumarinul este un ton închis de...', null, 'albastru', ['galben', 'roșu']),
    e('☁️ Un nor de ploaie îl pictăm cu...', 'Cu ce culori pictăm un nor de ploaie?', 'griuri colorate', ['galben aprins', 'roșu curat']),
  ];
}
