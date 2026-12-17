// Muzică și mișcare, clasa I: Facem jucării muzicale din materiale refolosibile (maracas, tobă, chitară din cutie), în siguranță. Profesor: Noti.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-jucarii-refolosibile', titlu: 'Jucării muzicale din materiale refolosibile', icon: '♻️', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-jucarii-refolosibile'] };
export const CAPITOLE = ['Pornim', 'Maracasul', 'Toba și chitara', 'În siguranță', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi transformăm lucruri pe care le-am fi aruncat în jucării muzicale!', s: { obiecte: rand([['rec', '♻️'], ['muz', '🎶']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Din ce lucruri putem face instrumente?' },
  { c: 'B', poza: 'arata', t: 'Din cutii de carton, sticle de plastic goale, tuburi de carton și elastice. Le spălăm și le folosim din nou.', s: { obiecte: rand([['cutie', '📦', 'cutie'], ['sticla', '🧴', 'sticlă de plastic'], ['tub', '🧻', 'tub de carton']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă să refolosim un lucru?', var: ['îl folosim din nou', 'îl aruncăm imediat', 'cumpărăm altul'], corect: 'îl folosim din nou', bine: 'Corect! Așa avem grijă și de natură.', rau: 'A refolosi înseamnă a folosi din nou un lucru.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Maracasul: punem o mână de orez sau de boabe într-o sticlă mică de plastic. Închidem bine capacul, iar un adult îl lipește cu bandă.', s: { obiecte: [{ k: 'sticla', e: '🧴', x: 110, y: 200, m: 90 }, ...coloanaCuv([['p1', '1. Punem orez în sticlă'], ['p2', '2. Închidem capacul'], ['p3', '3. Adultul lipește bandă']], 120, { m: 24, x: 380 }, 80)] } },
  { c: 'C', poza: 'bucuros', t: 'Îl scutur și foșnește ca ploaia!' },
  { c: 'B', q: { text: 'De ce lipim capacul maracasului?', var: ['să nu cadă boabele', 'să fie mai greu', 'să nu sune'], corect: 'să nu cadă boabele', bine: 'Corect! Boabele mici nu au ce căuta în gură sau în nas.', rau: 'Lipim capacul ca să nu cadă boabele. Boabele mici sunt periculoase pentru gură și nas.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Toba: întoarcem o cutie de carton sau o găleată de plastic și batem în ea cu palma sau cu o lingură de lemn.', s: { obiecte: rand([['cutie', '📦', 'cutie întoarsă'], ['lingura', '🥄', 'lingură de lemn']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Chitara: întindem câteva elastice peste o cutie deschisă. Când le ciupim, elasticele vibrează și cântă. Cele mai întinse sună mai înalt.', s: { obiecte: [{ k: 'cutie', e: '📦', x: 200, y: 150, m: 110 }, { k: 'chit', e: '🎸', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Cum cântăm la chitara din cutie?', var: ['ciupim elasticele', 'suflăm în ea', 'o scuturăm'], corect: 'ciupim elasticele', bine: 'Bravo! Elasticele vibrează și cântă.', rau: 'La chitara din cutie ciupim elasticele.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă vreau să tai cutia?' },
  { c: 'B', poza: 'arata', t: 'Foarfeca și lipiciul le folosim doar cu ajutorul unui adult. Nu folosim sticlă, conserve sau capace de metal cu margini tăioase.', s: { obiecte: [{ k: 'adult', e: '🧑‍🏫', l: 'cu un adult', x: 200, y: 150, m: 100 }, { k: 'borcan', e: '🫙', l: 'fără sticlă', x: 424, y: 150, m: 100, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini după lucru. Boabele nu le punem niciodată în gură, în nas sau în ureche.' },
  { c: 'B', q: { text: 'Ce nu folosim pentru jucăriile noastre?', var: ['borcanul de sticlă', 'cutia de carton', 'tubul de carton'], corect: 'borcanul de sticlă', bine: 'Corect! Sticla se poate sparge și ne putem tăia.', rau: 'Nu folosim sticlă: se poate sparge și ne putem tăia.' } },
  { c: 'B', poza: 'bucuros', t: 'Acum avem o orchestră! Maracasul, toba și chitara pot însoți un cântec. Cântăm încet, ca să se audă și vocile.', s: { obiecte: rand([['m', '🧴', 'maracas'], ['t', '📦', 'tobă'], ['c', '🎸', 'chitară']], 150, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: din lucruri refolosite facem instrumente, dar lucrăm în siguranță, cu un adult alături.', s: { obiecte: [], card: { titlu: '⭐ Jucării din materiale refolosibile', randuri: ['Maracas: sticlă de plastic și orez', 'Tobă: cutie; chitară: cutie și elastice', 'Fără sticlă și margini tăioase, cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Maracasul e o sticlă de plastic cu orez, toba e o cutie întoarsă, chitara e o cutie cu elastice. Lucrăm fără sticlă și cu un adult.' });
  return [
    e('🧴 Din sticla de plastic și orez facem...', 'Ce facem din sticla de plastic și orez?', 'un maracas', ['o vioară', 'un pian']),
    e('📦 Dintr-o cutie de carton întoarsă facem...', 'Ce facem dintr-o cutie de carton întoarsă?', 'o tobă', ['un fluier', 'o trompetă']),
    e('Chitara din cutie are corzi din...', null, 'elastice', ['spaghete', 'hârtie']),
    e('Foarfeca o folosim...', null, 'cu un adult', ['pe fugă', 'în joacă']),
    e('Pentru jucării nu folosim...', null, 'cioburi de sticlă', ['cutii de carton', 'tuburi de carton']),
    e('Boabele din maracas nu le punem...', null, 'în gură', ['în sticlă', 'în cutie']),
  ];
}
