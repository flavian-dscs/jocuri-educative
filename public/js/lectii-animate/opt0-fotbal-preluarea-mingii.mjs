// Ora de fotbal (opțional), clasa pregătitoare: Preluarea (oprirea) mingii: privim mingea care vine, ne mutăm în calea
// ei, punem piciorul în fața mingii și îl lăsăm „moale”, ca o pernă, ca mingea să rămână lângă noi, gata de pasă.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-preluarea-mingii', titlu: 'Preluarea (oprirea) mingii', icon: '🛑', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-preluarea-mingii'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Ca o pernă', 'Exersăm în doi', 'Regula'];

const PASII = coloanaCuv([['1', '1. privesc mingea care vine'], ['2', '2. mă mut în calea ei'], ['3', '3. pun piciorul în fața mingii'], ['4', '4. piciorul moale, ca o pernă']], 90, {}, 70);
const VINE = [
  { k: 'coleg', e: '👧', l: 'colegul', m: 70, x: 110, y: 180 },
  { k: 'drum', w: '→ → →', c: '#ffffff', m: 24, x: 260, y: 210 },
  { k: 'minge', e: '⚽', m: 40, x: 400, y: 210 },
  { k: 'eu', e: '🧒', l: 'eu opresc mingea', m: 70, x: 510, y: 180 },
];
const PERNA = rand([['tare', '🧱', 'picior țeapăn: mingea sare departe'], ['moale', '🛏️', 'picior moale: mingea rămâne']], 160, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Colegul îți trimite mingea. Azi învățăm s-o oprim.', s: { obiecte: VINE } },
  { c: 'B', poza: 'arata', t: 'A opri mingea se mai spune „a prelua mingea”. După ce o oprim, o putem pasa.' },

  // Pas cu pas
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi privim mingea care vine. Nu ne uităm în altă parte.', s: { obiecte: cu(PASII, '1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne mutăm repede în calea mingii. Nu așteptăm să vină ea la noi.', s: { obiecte: cu(PASII, '2', { lumina: true }) } },
  { c: 'B', q: { text: 'Vine mingea spre tine. Ce faci întâi?', var: ['o privesc', 'mă întorc cu spatele', 'închid ochii'], corect: 'o privesc', bine: 'Corect! Ochii pe minge.', rau: 'Întâi privim mingea care vine.' }, s: { obiecte: cu(PASII, '1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Punem piciorul în fața mingii. Celălalt picior ne ține în echilibru.', s: { obiecte: cu(PASII, '3', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem piciorul ca să oprim mingea?', var: ['în fața mingii', 'în spatele nostru', 'pe cap'], corect: 'în fața mingii', bine: 'Bravo! Piciorul în calea mingii.', rau: 'Ca s-o oprim, punem piciorul în fața mingii.' }, s: { obiecte: cu(PASII, '3', { lumina: true }) } },

  // Ca o pernă
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă piciorul e țeapăn, mingea sare departe de noi.', s: { obiecte: cu(PERNA, 'tare', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă piciorul e moale și se trage puțin înapoi, mingea se oprește lângă noi. Ca pe o pernă!', s: { obiecte: cu(PERNA, 'moale', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci piciorul meu e ca o pernă pentru minge?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Primește mingea ușor, fără s-o lovească.' },
  { c: 'B', q: { text: 'Cum e piciorul când oprim mingea?', var: ['moale, ca o pernă', 'țeapăn, ca un zid', 'în aer, sus'], corect: 'moale, ca o pernă', bine: 'Corect! Așa mingea rămâne lângă noi.', rau: 'Piciorul e moale, ca o pernă. Așa mingea nu sare departe.' }, s: { obiecte: cu(PERNA, 'moale', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea oprită stă aproape de picior. Așa o putem pasa imediat.' },

  // Exersăm în doi
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm în doi. Unul trimite mingea pe jos, încet. Celălalt o oprește.', s: { obiecte: VINE } },
  { c: 'B', poza: 'arata', t: 'Apoi schimbăm: cel care a oprit mingea o trimite înapoi.', s: { obiecte: cu(VINE, 'drum', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oprim mingea cu un picior, apoi cu celălalt. Dacă scapă mingea, o aducem și încercăm iar.' },
  { c: 'B', q: { text: 'Ți-a scăpat mingea. Ce faci?', var: ['o aduc și încerc iar', 'plâng și plec', 'o lovesc departe'], corect: 'o aduc și încerc iar', bine: 'Bravo! Așa se învață.', rau: 'Nu-i nimic. Aducem mingea și încercăm din nou.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum oprim mingea!', s: { obiecte: [], card: { titlu: '⭐ Oprim mingea', randuri: ['Privesc mingea care vine', 'Mă mut în calea ei', 'Piciorul în fața mingii', 'Piciorul moale, ca o pernă', 'Mingea rămâne lângă mine'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Privim mingea, ne mutăm în calea ei și punem piciorul moale în fața ei. Mingea rămâne lângă noi.' });
  return [
    e('👀 Când vine mingea, o...', 'privim', ['ocolim', 'uităm']),
    e('Ne mutăm în calea...', 'mingii', ['porții', 'mașinii']),
    e('🛏️ Piciorul care oprește mingea e moale, ca o...', 'pernă', ['piatră', 'ușă']),
    e('Cu piciorul țeapăn, mingea...', 'sare departe', ['se oprește lângă noi', 'dispare']),
    e('⚽ Mingea oprită stă...', 'aproape de picior', ['în copac', 'pe acoperiș']),
    e('Exersăm oprirea mingii cu...', 'ambele picioare', ['un deget', 'mâinile']),
  ];
}
