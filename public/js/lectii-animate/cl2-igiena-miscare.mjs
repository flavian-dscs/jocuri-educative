// Matematică și explorarea mediului, clasa a II-a: Sănătatea – igiena personală (spălatul corect pe mâini), somnul și mișcarea zilnică. Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-igiena-miscare', titlu: 'Igiena, somnul și mișcarea', icon: '🧼', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-igiena-miscare'] };
export const CAPITOLE = ['Pornim', 'Mâinile curate', 'Somnul', 'Mișcarea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm trei secrete ale sănătății: mâinile curate, somnul bun și mișcarea.' },
  { c: 'C', poza: 'bucuros', t: 'Pe mâini mă spăl, dar repede, repede!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ei, aici e secretul! Ca să plece microbii, frecăm mâinile cu săpun cel puțin douăzeci de secunde.', s: { obiecte: [{ k: 'sp', e: '🧼', x: 200, y: 150, m: 100 }, { k: 'ce', e: '⏱️', l: '20 de secunde', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Cât durează douăzeci de secunde? Cam cât cânți în gând de două ori cântecul „Mulți ani trăiască”.' },
  { c: 'B', poza: 'arata', t: 'Pașii sunt aceștia: udăm mâinile și punem săpun. Frecăm palmele, dosul palmelor, printre degete și unghiile. Apoi clătim și ne ștergem cu un prosop curat.', s: { obiecte: coloanaCuv([['p1', '💧 udăm mâinile'], ['p2', '🧼 punem săpun'], ['p3', '🙌 frecăm palme, degete, unghii'], ['p4', '🚿 clătim bine'], ['p5', '🧺 ștergem cu prosop curat']], 70, { m: 24 }, 64) } },
  { c: 'B', q: { text: 'Cât timp frecăm mâinile cu săpun?', var: ['douăzeci de secunde', 'o secundă', 'o oră'], corect: 'douăzeci de secunde', bine: 'Bravo! Douăzeci de secunde, cât două cântece în gând.', rau: 'O secundă e prea puțin. Frecăm cel puțin douăzeci de secunde.' } },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini înainte de masă, după toaletă, când venim de afară și după ce mângâiem un animal.', s: { obiecte: rand([['c1', '🍽️', 'înainte de masă'], ['c2', '🚽', 'după toaletă'], ['c3', '🏠', 'când venim acasă'], ['c4', '🐕', 'după animale']], 160, { m: 64 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea secret este somnul. Când dormim, corpul se odihnește și crește, iar creierul pune în ordine ce am învățat.', s: { obiecte: [{ k: 'so', e: '🛌', x: 260, y: 160, m: 120 }, { k: 'lu', e: '🌙', x: 420, y: 110, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Un copil de vârsta ta are nevoie de multe ore de somn, cam zece ore în fiecare noapte. De aceea mergem la culcare devreme.', s: { obiecte: [{ k: 'so', e: '🛌', x: 312, y: 140, m: 110 }], creta: ['21:00 → 7:00 = 10 ore de somn'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Cu o oră înainte de culcare lăsăm deoparte tableta, telefonul și televizorul. Lumina ecranului ne ține treji. O carte ne ajută să adormim ușor.', s: { obiecte: [{ k: 'ta', e: '📱', x: 200, y: 160, m: 90, tai: true }, { k: 'ca', e: '📖', l: 'o poveste', x: 424, y: 160, m: 90 }], creta: [] } },
  { c: 'B', q: { text: 'Ce facem înainte de culcare?', var: ['citim o carte', 'ne jucăm pe tabletă', 'alergăm prin casă'], corect: 'citim o carte', bine: 'Bravo! Cartea ne liniștește, iar ecranele ne țin treji.', rau: 'Înainte de somn citim o carte. Tableta și alergatul ne țin treji.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Al treilea secret este mișcarea. Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi: alergat, sărit, înot, bicicletă sau joacă afară.', s: { obiecte: rand([['s1', '🏃', 'alergat'], ['s2', '🚴', 'bicicletă'], ['s3', '🏊', 'înot'], ['s4', '⚽', 'fotbal']], 150, { m: 72 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu merg cu bicicleta în parc!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Mișcarea face mușchii și oasele puternice și inima sănătoasă. După sport bem apă și ne spălăm.', s: { obiecte: rand([['b1', '💪', 'mușchi'], ['b2', '🦴', 'oase'], ['b3', '❤️', 'inimă']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Cât ne mișcăm în fiecare zi?', var: ['cel puțin o oră', 'deloc', 'un minut'], corect: 'cel puțin o oră', bine: 'Corect! Cel puțin o oră de mișcare pe zi.', rau: 'Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi.' } },
  { c: 'B', q: { text: 'Ce ne ajută să fim sănătoși?', var: ['somnul de noapte', 'stat mult la televizor', 'dulciuri seara'], corect: 'somnul de noapte', bine: 'Bravo! Somnul bun ne odihnește și ne ajută să creștem.', rau: 'Somnul de noapte ne ajută. Televizorul și dulciurile de seară nu.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei secrete: mâini curate, somn bun și mișcare în fiecare zi.', s: { obiecte: [], card: { titlu: '⭐ Trei secrete ale sănătății', randuri: ['Mâini spălate cu săpun 20 de secunde.', 'Cam 10 ore de somn în fiecare noapte.', 'Cel puțin o oră de mișcare pe zi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Frecăm mâinile cu săpun douăzeci de secunde, dormim cam zece ore și ne mișcăm cel puțin o oră pe zi.' });
  return [
    e('Cât timp frecăm mâinile cu săpun?', 'douăzeci de secunde', ['două secunde', 'zece minute']),
    e('Când ne spălăm pe mâini?', 'când venim de afară', ['înainte să ne murdărim', 'doar duminica']),
    e('Cam câte ore doarme noaptea un copil de clasa a doua?', 'zece ore', ['trei ore', 'douăzeci de ore']),
    e('Ce ne ajută să adormim ușor?', 'o carte', ['tableta', 'un joc pe telefon']),
    e('Ce face mișcarea pentru corp?', 'întărește mușchii', ['slăbește oasele', 'strică inima']),
    e('Care este o mișcare bună?', 'mersul pe bicicletă', ['statul la televizor', 'jocul pe telefon']),
  ];
}
