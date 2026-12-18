// Matematică și explorarea mediului, clasa a II-a: Mediul de viață – lacul, iazul, balta (ape stătătoare, plantele și animalele lor). Profesor: Labo.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-balta-lacul', titlu: 'Mediul de viață: lacul, iazul, balta', icon: '🐸', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-balta-lacul'] };
export const CAPITOLE = ['Pornim', 'Ape stătătoare', 'Plantele', 'Animalele', 'Regula'];

const et = (k, w, x, y) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi mergem pe malul unui lac și ne uităm cine trăiește acolo.' },
  { c: 'C', poza: 'bucuros', t: 'Am văzut odată rațe pe un lac!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lacul, iazul și balta au apă stătătoare: apa lor nu curge, ca a râului. Fiecare este un mediu de viață, adică o casă pentru plante și animale.', s: { obiecte: randCuv([['l1', 'lacul'], ['l2', 'iazul'], ['l3', 'balta']], 120, { bg: '#bfdbfe' }), creta: ['apă stătătoare = apă care nu curge'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Lacul este mare și adânc. Iazul este un lac făcut de oameni, care opresc apa unui pârâu cu un dig. Balta este mică, puțin adâncă, și vara poate seca.', s: { obiecte: coloanaCuv([['l1', 'Lacul: mare și adânc'], ['l2', 'Iazul: făcut de oameni, cu un dig'], ['l3', 'Balta: mică, poate seca vara']], 110, { bg: '#bfdbfe', m: 24 }, 90), creta: [] } },
  { c: 'B', q: { text: 'Ce apă poate seca vara?', var: ['balta', 'lacul adânc', 'marea'], corect: 'balta', bine: 'Bravo! Balta e puțin adâncă, iar vara apa ei se poate evapora.', rau: 'Balta are apă puțină și vara poate seca. Lacul e mare și adânc.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe mal, în apa mică, cresc stuful și papura, înalte și subțiri. Rădăcinile lor stau în noroi, iar tulpinile ies mult deasupra apei.', s: { obiecte: rand([['p1', '🌾', 'stuful'], ['p2', '🌾', 'papura']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Pe apă plutește nufărul, cu frunze mari și rotunde și flori albe sau galbene. Uneori apa e acoperită de lintiță, niște frunzulițe mici și verzi.', s: { obiecte: [{ k: 'nu', e: '🪷', l: 'nufărul', x: 220, y: 150, m: 110 }, { k: 'li', e: '🟢', l: 'lintița', x: 430, y: 150, m: 40 }] } },
  { c: 'B', q: { text: 'Ce plantă plutește pe apa lacului?', var: ['nufărul', 'bradul', 'ghiocelul'], corect: 'nufărul', bine: 'Corect! Frunzele nufărului plutesc pe apă.', rau: 'Bradul și ghiocelul cresc pe uscat. Pe apă plutește nufărul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În apă trăiesc peștii: crapul, carasul și știuca. Ei respiră cu branhiile și înoată cu ajutorul înotătoarelor.', s: { obiecte: rand([['a1', '🐟', 'crapul'], ['a2', '🐟', 'carasul'], ['a3', '🐟', 'știuca']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Rața înoată ușor, pentru că are între degete o pieliță, ca o vâslă. Penele ei sunt unse cu un fel de ulei și nu se udă.', s: { obiecte: [{ k: 'ra', e: '🦆', l: 'rața', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Broasca își depune ouăle în apă. Din ouă ies mormolocii, care au coadă și trăiesc doar în apă. Încet, le cresc picioare, coada dispare și devin broaște.', s: { obiecte: [...randCuv([['b1', 'ouă'], ['b2', 'mormoloc'], ['b3', 'broscuță']], 120, { m: 24, bg: '#bbf7d0' }), { k: 'b4', e: '🐸', l: 'broasca', x: 312, y: 260, m: 90 }] } },
  { c: 'B', q: { text: 'Cum se numește puiul de broască?', var: ['mormoloc', 'boboc', 'purcel'], corect: 'mormoloc', bine: 'Bravo! Mormolocul are coadă și trăiește în apă, apoi devine broască.', rau: 'Puiul de broască este mormolocul. Bobocul este puiul de rață.' } },
  { c: 'B', poza: 'arata', t: 'Deasupra apei zboară libelule. Printre stuf pândește bâtlanul, o pasăre cu picioare și gât lung, care prinde pești și broaște.', s: { obiecte: randCuv([['z1', 'libelula'], ['z2', 'bâtlanul']], 150, { bg: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci toți au nevoie de apa lacului.' },
  { c: 'B', poza: 'arata', t: 'Exact! Plantele le dau adăpost animalelor, broaștele mănâncă insecte, iar bâtlanul mănâncă broaște și pești. Dacă apa se murdărește, suferă toți.', s: { obiecte: [{ k: 'i1', e: '🦟', l: 'insecta', x: 140, y: 150, m: 70 }, { k: 'i2', w: '➜', x: 240, y: 150, m: 40 }, { k: 'i3', e: '🐸', l: 'broasca', x: 340, y: 150, m: 70 }, { k: 'i4', w: '➜', x: 430, y: 150, m: 40 }, et('i5', 'bâtlanul', 520, 150)] } },
  { c: 'B', q: { text: 'De ce are rața pielițe între degete?', var: ['ca să înoate', 'ca să se cațere', 'ca să sape'], corect: 'ca să înoate', bine: 'Corect! Picioarele ei sunt ca niște vâsle.', rau: 'Pielița dintre degete o ajută pe rață să înoate, ca o vâslă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: lacul, iazul și balta sunt ape stătătoare, pline de viață.', s: { obiecte: [], card: { titlu: '⭐ Lacul, iazul, balta', randuri: ['Au apă stătătoare.', 'Plante: stuful, papura, nufărul.', 'Animale: pești, broaște, rațe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Lacul, iazul și balta au apă stătătoare. Acolo cresc stuful și nufărul și trăiesc pești, broaște și rațe.' });
  return [
    e('Cum este apa lacului?', 'stătătoare', ['curgătoare', 'înghețată mereu']),
    e('Ce lac este făcut de oameni?', 'iazul', ['marea', 'balta']),
    e('Ce plantă crește pe malul bălții?', 'stuful', ['cactusul', 'bradul']),
    e('Din ce iese mormolocul?', 'din oul de broască', ['din sămânță', 'din cuib']),
    e('Cu ce respiră peștii din lac?', 'cu branhiile', ['cu plămânii', 'cu frunzele']),
    e('Ce pasăre înoată pe lac?', 'rața', ['bufnița', 'vrabia']),
  ];
}
