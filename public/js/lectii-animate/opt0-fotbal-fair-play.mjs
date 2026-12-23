// Ora de fotbal (opțional), clasa pregătitoare: Fair-play: dăm și primim ajutor (îl ajutăm pe colegul căzut, spunem
// „mulțumesc”), lăudăm faptele frumoase, încurajăm coechipierii și adversarii, respectăm deciziile profesorului, dăm
// mâna la final, fie că am câștigat, fie că am pierdut. Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-fair-play', titlu: 'Fair-play: ne ajutăm și ne încurajăm', icon: '🤝', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-fair-play'] };
export const CAPITOLE = ['Pornim', 'Ne ajutăm', 'Ne încurajăm', 'Lăudăm ce e frumos', 'Regula'];

const AJUTOR = rand([['cazut', '🧒', 'colegul a căzut'], ['mana', '🤝', 'îi întind mâna'], ['prof', '🙋', 'anunț profesorul']], 160, { m: 80 });
const VORBE = randCuv([['b', '„Bravo!”'], ['h', '„Hai, poți!”'], ['d', '„Data viitoare iese!”']], 160, { m: 22, bg: '#bbf7d0' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm un cuvânt important: fair-play.', s: { obiecte: [{ k: 'fp', w: 'FAIR-PLAY', box: true, bg: '#fde68a', m: 40, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Fair-play înseamnă să jucăm corect și frumos. Să ne purtăm frumos cu toți.' },
  { c: 'C', poza: 'gandeste', t: 'Și cu cei din cealaltă echipă?' },
  { c: 'B', poza: 'bucuros', t: 'Da, și cu ei! Adversarii sunt tot colegii noștri.' },

  // Ne ajutăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Un coleg a căzut. Ne oprim și îi întindem mâna să se ridice.', s: { obiecte: cu(AJUTOR, ['cazut', 'mana'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă îl doare, anunțăm imediat profesorul.', s: { obiecte: cu(AJUTOR, 'prof', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg din cealaltă echipă a căzut. Ce faci?', var: ['îl ajut să se ridice', 'râd de el', 'iau mingea și fug'], corect: 'îl ajut să se ridice', bine: 'Bravo! Asta e fair-play.', rau: 'Îl ajutăm să se ridice, chiar dacă e din cealaltă echipă.' }, s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'Și noi primim ajutor. Când cineva ne ajută, spunem „mulțumesc”.', s: { obiecte: [{ k: 'm', w: '„Mulțumesc!”', box: true, bg: '#bfdbfe', m: 30, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Un coleg te-a ajutat să te ridici. Ce spui?', var: ['„Mulțumesc!”', '„Pleacă!”', 'nimic'], corect: '„Mulțumesc!”', bine: 'Corect! Mulțumim pentru ajutor.', rau: 'Când primim ajutor, spunem „mulțumesc”.' } },

  // Ne încurajăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Colegul a greșit o pasă? Nu-l certăm. Îl încurajăm.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Spunem „Hai, poți!” sau „Data viitoare iese!”. Așa prinde curaj.', s: { obiecte: cu(VORBE, ['h', 'd'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău a ratat un șut. Ce îi spui?', var: ['„Data viitoare iese!”', '„Ești cel mai slab!”', '„Nu mai juca!”'], corect: '„Data viitoare iese!”', bine: 'Bravo! Încurajarea ajută.', rau: 'Îl încurajăm: „Data viitoare iese!”' }, s: { obiecte: cu(VORBE, 'd', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ascultăm ce decide profesorul. Nu ne certăm cu el și nici între noi.' },

  // Lăudăm ce e frumos
  { cap: 3, c: 'B', poza: 'arata', t: 'Lăudăm ce e frumos: o pasă bună, un gol, un ajutor dat unui coleg.', s: { obiecte: rand([['pasa', '⚽', 'o pasă bună'], ['gol', '🥅', 'un gol'], ['ajutor', '🤝', 'un ajutor']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Putem lăuda și adversarul, când face ceva frumos. Spunem „Bravo!”.', s: { obiecte: cu(VORBE, 'b', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final dăm mâna cu toți. Fie că am câștigat, fie că am pierdut.', s: { obiecte: [{ k: 'mana', e: '🤝', l: 'mulțumim pentru joc', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce faci la final?', var: ['dau mâna cu toți', 'plec supărat', 'arunc mingea'], corect: 'dau mâna cu toți', bine: 'Corect! Data viitoare poate câștigăm.', rau: 'La final dăm mâna cu toți, chiar dacă am pierdut.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare îi spun și eu „Bravo!” colegului meu!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fair-play!', s: { obiecte: [], card: { titlu: '⭐ Fair-play', randuri: ['Îl ajut pe colegul căzut', 'Spun „mulțumesc” când sunt ajutat', 'Încurajez: „Hai, poți!”', 'Laud ce e frumos: „Bravo!”', 'La final dau mâna cu toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Fair-play înseamnă să jucăm corect și frumos: ne ajutăm, ne încurajăm, lăudăm ce e frumos și dăm mâna la final.' });
  return [
    e('Fair-play înseamnă să jucăm...', 'corect și frumos', ['urât și cu ceartă', 'fără reguli']),
    e('🤝 Colegului căzut îi întindem...', 'mâna', ['mingea', 'piciorul']),
    e('Când primim ajutor, spunem...', '„mulțumesc”', ['„pleacă”', '„nu vreau”']),
    e('Colegul a greșit. Noi îl...', 'încurajăm', ['certăm', 'împingem']),
    e('🥅 Adversarul a dat un gol frumos. Îi spunem...', '„Bravo!”', ['„Nu se pune!”', '„Ești urât!”']),
    e('La final, dăm mâna cu...', 'toți', ['nimeni', 'doar cu prietenii']),
  ];
}
