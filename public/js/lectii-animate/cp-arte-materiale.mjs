// Arte vizuale și abilități practice, clasa pregătitoare: Materialele din jur: le pipăim și le sortăm. Profesor: Penso.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-materiale', titlu: 'Materialele din jurul nostru', icon: '🧶', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-materialele-sortam'] };
export const CAPITOLE = ['Pornim', 'Pipăim', 'Sortăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Pentru lucrările noastre folosim multe materiale: hârtie, lemn, sfoară, frunze, pietricele.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le pipăim cu degetele. Pana e moale, pietricica e tare, glaspapirul e aspru, iar sticla e netedă.', s: { obiecte: rand([['pana', '🪶', 'moale'], ['piatra', '🪨', 'tare']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și blana pisicii e moale!' },
  { c: 'B', q: { text: 'Cum este pietricica atunci când o atingi?', var: ['tare', 'moale', 'lipicioasă'], corect: 'tare', bine: 'Corect! Pietricica e tare.', rau: 'Piatra nu se îndoaie: e tare.' }, s: { obiecte: [{ k: 'd', e: '🪨', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum este pana?', var: ['moale', 'tare', 'ascuțită'], corect: 'moale', bine: 'Bravo! Pana e moale și ușoară.', rau: 'Pana e moale și ușoară.' }, s: { obiecte: [{ k: 'd', e: '🪶', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum le sortăm, adică le punem în grupe. Unele vin din natură: frunze, conuri, scoici. Altele sunt făcute de om: hârtia, nasturii, mărgelele.', s: { obiecte: rand([['frunza', '🍁'], ['con', '🌰'], ['scoica', '🐚'], ['nasture', '🔘']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Care material vine din natură?', var: ['frunza', 'nasturele', 'mărgeaua'], corect: 'frunza', bine: 'Corect! Frunza crește în copac.', rau: 'Frunza vine din natură; nasturii și mărgelele sunt făcute de om.' }, s: { obiecte: rand([['frunza', '🍁'], ['nasture', '🔘']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Le putem sorta și după culoare, după mărime sau după cum le simțim: moi într-o cutie, tari în alta.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: pipăim cu grijă, ne uităm atent și punem fiecare material la locul lui.', s: { obiecte: [], card: { titlu: '⭐ Materialele', randuri: ['Moale sau tare', 'Aspru sau neted', 'Din natură sau făcut de om'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pana e moale, piatra e tare. Frunzele și scoicile vin din natură.' });
  return [
    e('🐚 Scoica vine...', 'De unde vine scoica?', 'din natură', ['din fabrică', 'din magazin']),
    e('🧸 Ursulețul de pluș e...', 'Cum este ursulețul de pluș?', 'moale', ['tare', 'ascuțit']),
    e('Glaspapirul, când îl atingi, e...', null, 'aspru', ['neted', 'ud']),
    e('🔘 Nasturele e făcut...', 'Nasturele e făcut de cine?', 'de om', ['de copac', 'de mare']),
    e('Să sortăm înseamnă să punem în...', null, 'grupe', ['gură', 'buzunar']),
  ];
}
