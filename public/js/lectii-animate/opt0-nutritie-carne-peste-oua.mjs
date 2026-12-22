// Educație nutrițională (opțional), clasa pregătitoare: Carnea, peștele și ouăle. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-carne-peste-oua', titlu: 'Carnea, peștele și ouăle', icon: '🍗', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-carne-peste-oua'] };
export const CAPITOLE = ['Pornim', 'Carnea', 'Peștele', 'Ouăle', 'Regula'];

const ROSIE = rand([['vita', '🥩', 'vită'], ['porc', '🥓', 'porc'], ['miel', '🍖', 'miel']], 150, { m: 90 });
const ALBA = rand([['pui', '🍗', 'pui'], ['curcan', '🦃', 'curcan']], 150, { m: 90 });
const OUA = [
  { k: 'gaina', e: '🥚', l: 'găină', x: 156, y: 160, m: 60 },
  { k: 'rata', e: '🥚', l: 'rață', x: 312, y: 160, m: 80 },
  { k: 'gasca', e: '🥚', l: 'gâscă', x: 468, y: 160, m: 105 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre carne, pește și ouă.' },
  { c: 'C', poza: 'gandeste', t: 'De ce le mâncăm?' },
  { c: 'B', poza: 'arata', t: 'Ele ne ajută să creștem mari și puternici.', s: { obiecte: rand([['carne', '🍗'], ['peste', '🐟'], ['ou', '🥚']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Carnea poate fi roșie: de vită, de porc sau de miel.', s: { obiecte: ROSIE } },
  { c: 'B', poza: 'arata', t: 'Carnea poate fi și albă: de pui sau de curcan.', s: { obiecte: ALBA } },
  { c: 'B', q: { text: 'Carnea de pui este...', var: ['carne albă', 'carne roșie', 'pește'], corect: 'carne albă', bine: 'Corect! Puiul este carne albă.', rau: 'Puiul și curcanul sunt carne albă.' }, s: { obiecte: [{ k: 'pui', e: '🍗', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și crenvurștii sunt din carne?' },
  { c: 'B', poza: 'arata', t: 'Da, ei sunt preparate din carne. Pe ei îi mâncăm mai rar.', s: { obiecte: [{ k: 'crenv', e: '🌭', l: 'preparate din carne', x: 312, y: 150, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Peștele trăiește în apă. Este gustos și sănătos.', s: { obiecte: [{ k: 'peste', e: '🐟', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Când mâncăm pește, avem grijă la oase. Un adult ne ajută să le scoatem.', s: { obiecte: [{ k: 'peste', e: '🐟', x: 230, y: 150, m: 100 }, { k: 'adult', e: '🧑', l: 'un adult ajută', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce facem când mâncăm pește?', var: ['avem grijă la oase', 'mâncăm foarte repede', 'vorbim cu gura plină'], corect: 'avem grijă la oase', bine: 'Bravo! Mâncăm încet, iar un adult ne ajută cu oasele.', rau: 'La pește mâncăm încet și avem grijă la oase.' }, s: { obiecte: [{ k: 'peste', e: '🐟', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ouăle pot fi de găină, de rață sau de gâscă.', s: { obiecte: OUA } },
  { c: 'C', poza: 'gandeste', t: 'Care ou este cel mai mare?' },
  { c: 'B', poza: 'arata', t: 'Oul de gâscă! Dar cel mai des mâncăm ouă de găină.', s: { obiecte: cu(OUA, 'gasca', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce pasăre ne dă ouăle pe care le mâncăm cel mai des?', var: ['găina', 'rața', 'gâsca'], corect: 'găina', bine: 'Corect! Mâncăm cel mai des ouă de găină.', rau: 'Cel mai des mâncăm ouă de găină.' }, s: { obiecte: [{ k: 'gaina', e: '🐔', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Carnea, peștele și ouăle le mâncăm doar bine gătite.', s: { obiecte: rand([['friptura', '🍗'], ['ochi', '🍳'], ['peste', '🐟']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum mâncăm carnea și ouăle?', var: ['bine gătite', 'crude', 'înghețate'], corect: 'bine gătite', bine: 'Bravo! Le mâncăm doar bine gătite.', rau: 'Carnea și ouăle se mănâncă doar bine gătite.' }, s: { obiecte: [{ k: 'ochi', e: '🍳', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acasă, întreabă un adult ce ați mâncat azi: carne, pește sau ouă? Apoi desenează!', s: { obiecte: [{ k: 'desen', e: '🖍️', x: 312, y: 150, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am mâncat azi un ou fiert!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Carne, pește, ouă', randuri: ['Carne roșie: vită, porc, miel', 'Carne albă: pui, curcan', 'Ouă: de găină, rață, gâscă', 'Le mâncăm bine gătite'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Carne roșie: vită, porc, miel. Carne albă: pui, curcan. Ouă: de găină, rață, gâscă.' });
  return [
    e('🥩 Carnea de vită este...', 'carne roșie', ['carne albă', 'pește']),
    e('🦃 Carnea de curcan este...', 'carne albă', ['carne roșie', 'pește']),
    e('🐟 Peștele trăiește...', 'în apă', ['în copac', 'în pământ']),
    e('🥚 Cel mai mare ou este de...', 'gâscă', ['găină', 'rață']),
    e('Carnea de miel este...', 'carne roșie', ['carne albă', 'lapte']),
    e('Carnea și ouăle le mâncăm...', 'bine gătite', ['crude', 'stricate']),
    e('La pește avem grijă la...', 'oase', ['pene', 'coajă']),
    e('🐔 Ce ne dă găina?', 'ouă', ['lapte', 'miere']),
    e('🍗 Puiul este carne...', 'albă', ['roșie', 'verde']),
  ];
}
