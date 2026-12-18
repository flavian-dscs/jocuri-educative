// Muzică și mișcare, clasa I: Sunetele străzii, ale clasei și ale naturii; aproape și departe. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-sunetele-strazii', titlu: 'Sunetele străzii, ale clasei și ale naturii', icon: '🏙️', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-sunetele-strazii-naturii'] };
export const CAPITOLE = ['Pornim', 'În clasă', 'Pe stradă', 'În natură', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ne facem detectivi de sunete: aflăm unde suntem doar după ce auzim!', s: { obiecte: [{ k: 'd', e: '👂', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Putem afla unde suntem doar cu urechile?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Fiecare loc are sunetele lui. Închidem ochii și ascultăm cu atenție.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În clasă auzim clopoțelul de pauză, foșnetul paginilor, creta care scârțâie pe tablă și scaunele trase.', s: { obiecte: rand([['clopotel', '🔔', 'clopoțelul'], ['carte', '📖', 'paginile'], ['creta', '✏️', 'creta'], ['scaun', '🪑', 'scaunele']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce sunet ne anunță pauza?', var: ['clopoțelul', 'claxonul', 'tunetul'], corect: 'clopoțelul', bine: 'Corect! Clopoțelul sună la începutul și la sfârșitul orei.', rau: 'Pauza ne-o anunță clopoțelul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe stradă auzim motoarele mașinilor, claxonul, frânele, pașii trecătorilor și semaforul care piuie pentru cei care nu văd.', s: { obiecte: rand([['masina', '🚗', 'motorul'], ['semafor', '🚦', 'semaforul'], ['pasi', '👣', 'pașii'], ['autobuz', '🚌', 'frânele']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Unele sunete ale străzii ne țin în siguranță. Claxonul ne avertizează, iar sirena ne cere să facem loc. De aceea, pe stradă ascultăm mereu în jur.' },
  { c: 'B', q: { text: 'De ce piuie unele semafoare?', var: ['ajută nevăzătorii', 'cântă o melodie', 'sperie porumbeii'], corect: 'ajută nevăzătorii', bine: 'Corect! Piuitul le spune celor care nu văd când pot trece strada.', rau: 'Semaforul piuie ca să-i ajute pe cei care nu văd să treacă strada.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În natură auzim susurul pârâului, frunzele care foșnesc, greierii care țârâie seara și cocoșul care cântă dimineața.', s: { obiecte: rand([['parau', '🏞️', 'pârâul'], ['frunze', '🍃', 'frunzele'], ['greier', '🦗', 'greierii'], ['cocos', '🐓', 'cocoșul']], 160, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Bunicii mei au un cocoș. Cântă înainte să răsară soarele!' },
  { c: 'B', poza: 'bucuros', t: 'Ce frumos! Sunetele naturii sunt adesea liniștite și ne odihnesc urechile.' },
  { c: 'B', q: { text: 'Unde auzi greierii țârâind?', var: ['în natură', 'în clasă', 'la semafor'], corect: 'în natură', bine: 'Bravo! Greierii cântă seara, în iarbă.', rau: 'Greierii țârâie în natură, în iarbă.' } },
  { c: 'B', q: { text: 'Auzi claxoane și frâne. Unde ești?', var: ['pe stradă', 'în pădure', 'în clasă'], corect: 'pe stradă', bine: 'Corect! Claxoanele și frânele sunt sunete ale străzii.', rau: 'Claxoanele și frânele se aud pe stradă.' } },
  { c: 'B', poza: 'arata', t: 'Un detectiv bun află și dacă sunetul e aproape sau departe. Sunetul apropiat se aude tare, cel depărtat se aude slab.', s: { obiecte: [{ k: 'amb1', e: '🚑', x: 130, y: 170, m: 50, l: 'departe' }, { k: 'amb2', e: '🚑', x: 470, y: 170, m: 130, l: 'aproape' }] } },
  { c: 'B', q: { text: 'Sirena se aude tot mai tare. Ambulanța...', rostit: 'Sirena se aude tot mai tare. Ce face ambulanța?', var: ['se apropie', 'se îndepărtează', 'stă pe loc'], corect: 'se apropie', bine: 'Corect! Sunetul crește când sursa se apropie.', rau: 'Când sunetul se aude tot mai tare, ambulanța se apropie.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare loc are sunetele lui. Le ascultăm cu atenție și aflăm unde suntem și ce se întâmplă.', s: { obiecte: [], card: { titlu: '⭐ Detectivul de sunete', randuri: ['Clasa: clopoțelul, paginile, creta', 'Strada: claxonul, frânele, semaforul', 'Natura: pârâul, frunzele, greierii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În clasă: clopoțelul, paginile, creta. Pe stradă: claxonul, frânele, semaforul. În natură: pârâul, frunzele, greierii.' });
  return [
    e('🔔 Clopoțelul de pauză îl auzim...', 'Unde auzim clopoțelul de pauză?', 'la școală', ['în pădure', 'pe lac']),
    e('🦗 Cine țârâie seara în iarbă?', 'Cine țârâie seara în iarbă?', 'greierii', ['mașinile', 'scaunele']),
    e('🏞️ Apa pârâului...', 'Ce face apa pârâului?', 'susură', ['claxonează', 'latră']),
    e('Un sunet care se aude tot mai tare...', null, 'se apropie', ['se îndepărtează', 'se oprește']),
    e('Pe stradă, claxonul ne...', null, 'avertizează', ['adoarme', 'învață să cântăm']),
    e('Auzi foșnet de pagini și cretă pe tablă. Unde ești?', null, 'în clasă', ['pe stradă', 'la mare']),
  ];
}
