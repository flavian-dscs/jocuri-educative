// Educație fizică, clasa pregătitoare: Igiena după ora de sport și grija pentru echipament. Profesor: Iepu.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-igiena-efort', titlu: 'Igiena după sport', icon: '🧼', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-igiena-dupa-efort'] };
export const CAPITOLE = ['Pornim', 'După efort', 'Echipamentul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! După sport suntem obosiți și transpirați. Acum e timpul pentru curățenie!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La finalul orei ne liniștim: mergem ușor și respirăm adânc. Apoi bem apă, câte puțin.', s: { obiecte: [{ k: 'd', e: '💧', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini și pe față cu apă și săpun și ne ștergem cu prosopul nostru.', s: { obiecte: rand([['sapun', '🧼'], ['prosop', '🧻']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce facem imediat după sport?', var: ['ne spălăm pe mâini și pe față', 'mâncăm cu mâinile murdare', 'ne culcăm transpirați'], corect: 'ne spălăm pe mâini și pe față', bine: 'Corect! Curățenia ne ține sănătoși.', rau: 'După sport ne spălăm pe mâini și pe față.' } },
  { c: 'B', q: { text: 'Cum bem apa după efort?', var: ['câte puțin', 'o sticlă întreagă dintr-odată', 'deloc'], corect: 'câte puțin', bine: 'Bravo!', rau: 'După efort bem apă câte puțin.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne schimbăm tricoul transpirat cu unul uscat, ca să nu răcim. Echipamentul îl punem frumos în sacul de sport.', s: { obiecte: coloanaCuv([['p1', '1. Mă spăl'], ['p2', '2. Mă schimb'], ['p3', '3. Pun echipamentul în sac']], 100) } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce fac cu tricoul de sport?' },
  { c: 'B', poza: 'bucuros', t: 'Îl dai la spălat! Iar adidașii îi aerisești, ca să fie gata pentru ora următoare.' },
  { c: 'B', q: { text: 'De ce ne schimbăm tricoul transpirat?', var: ['ca să nu răcim', 'ca să fim la modă', 'ca să ne murdărim'], corect: 'ca să nu răcim', bine: 'Corect!', rau: 'Ne schimbăm ca să nu răcim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: după sport ne liniștim, bem apă, ne spălăm, ne schimbăm și avem grijă de echipament.', s: { obiecte: [], card: { titlu: '⭐ După sport', randuri: ['Beau apă, câte puțin', 'Mă spăl și mă schimb', 'Echipamentul la spălat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'După sport bem apă câte puțin, ne spălăm, ne schimbăm tricoul și dăm echipamentul la spălat.' });
  return [
    e('🧼 Pe mâini ne spălăm cu...', 'Cu ce ne spălăm pe mâini?', 'apă și săpun', ['suc', 'nisip']),
    e('Prosopul îl folosim pe...', null, 'al nostru', ['al colegului', 'oricare de pe jos']),
    e('👕 Tricoul de sport, acasă, îl dăm la...', 'Tricoul de sport, acasă, unde îl dăm?', 'spălat', ['frigider', 'gunoi']),
    e('👟 Adidașii îi...', 'Ce facem cu adidașii după sport?', 'aerisim', ['ascundem sub pat, umezi', 'udăm']),
    e('La finalul orei de sport ne...', null, 'liniștim', ['certăm', 'ascundem']),
  ];
}
