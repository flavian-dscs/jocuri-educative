// Educație fizică, clasa pregătitoare: Startul de sus, alergarea de viteză și reacția la semnal. Profesor: Iepu.
import { coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-start-viteza', titlu: 'Startul și alergarea de viteză', icon: '🏁', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-start-viteza-reactie'] };
export const CAPITOLE = ['Pornim', 'Startul de sus', 'Viteza', 'Reacția', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Iepurașii sunt foarte rapizi. Azi învățăm cum pornim repede la o cursă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Startul de sus: un picior în față, unul în spate, genunchii puțin îndoiți și corpul aplecat înainte.', s: { obiecte: coloanaCuv([['p1', 'Pe locuri!'], ['p2', 'Atenție!'], ['p3', 'Start!']], 100) } },
  { c: 'B', poza: 'arata', t: 'La pe locuri ne așezăm la linie, la atenție ne aplecăm, iar la start pornim ca vântul!' },
  { c: 'B', q: { text: 'Când pornim în cursă?', var: ['la start', 'la pe locuri', 'înainte de semnal'], corect: 'la start', bine: 'Corect! Pornim doar la start.', rau: 'Pornim la comanda start.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La alergarea de viteză alergăm cât de repede putem, pe o distanță scurtă, în culoarul nostru, până trecem linia de sosire.', s: { obiecte: [{ k: 'd', e: '🏁', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu ajung primul?' },
  { c: 'B', poza: 'bucuros', t: 'Important e să dai tot ce poți și să alergi până la capăt. Data viitoare vei alerga și mai repede!' },
  { c: 'B', q: { text: 'Unde alergăm în cursă?', var: ['în culoarul nostru', 'în culoarul colegului', 'unde vrem'], corect: 'în culoarul nostru', bine: 'Bravo! Așa nu ne ciocnim.', rau: 'Alergăm în culoarul nostru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Reacția înseamnă să pornim repede la semnal. Exersăm: la fluier pornim, la bătaia din palme ne oprim.' },
  { c: 'B', q: { text: 'Ce înseamnă o reacție bună?', var: ['pornim repede la semnal', 'pornim înaintea semnalului', 'nu pornim deloc'], corect: 'pornim repede la semnal', bine: 'Corect!', rau: 'Reacția bună: pornim repede, dar doar la semnal.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pe locuri, atenție, start! Alergăm în culoarul nostru până după linia de sosire.', s: { obiecte: [], card: { titlu: '⭐ Viteza', randuri: ['Pe locuri, atenție, start!', 'Alerg în culoarul meu', 'Trec linia de sosire'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe locuri, atenție, start! Alergăm repede în culoarul nostru până trecem linia de sosire.' });
  return [
    e('Pe locuri, atenție, ...', 'Pe locuri, atenție, și apoi?', 'start', ['stop', 'pauză']),
    e('🏁 Cursa se termină la linia de...', 'Cursa se termină la linia de ce?', 'sosire', ['plecare', 'pauză']),
    e('La atenție, corpul este...', null, 'aplecat înainte', ['culcat', 'întors înapoi']),
    e('Alergarea de viteză este pe o distanță...', null, 'scurtă', ['foarte lungă', 'în jurul orașului']),
    e('Dacă nu ajung primul, eu...', null, 'încerc din nou', ['mă supăr pe toți', 'renunț']),
  ];
}
