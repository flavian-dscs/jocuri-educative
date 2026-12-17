// Comunicare în limba română, clasa pregătitoare: Ce este? Cine este? Numim și descriem obiecte și persoane. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-ce-este', titlu: 'Ce este? Cine este?', icon: '❓', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-ce-este-cine-este'] };
export const CAPITOLE = ['Pornim', 'Ce? Cine?', 'Cum este?', 'Regula'];

const arata = (e, w, alt = {}) => [{ k: 'd', e, x: 312, y: 120, m: 130, ...alt }, { k: 'w', w, box: true, m: 28, x: 312, y: 280 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu două întrebări: Ce este? și Cine este?' },
  { c: 'C', poza: 'gandeste', t: 'Și când întreb ce, și când întreb cine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când arăt spre un lucru sau spre un animal, întreb: Ce este? Și răspundem: Este o minge.', s: { obiecte: arata('⚽', 'Ce este? Este o minge.') } },
  { c: 'B', poza: 'arata', t: 'Când arăt spre o persoană, întreb: Cine este? Și răspundem: Este doamna doctor.', s: { obiecte: arata('👩‍⚕️', 'Cine este? Este doamna doctor.') } },
  { c: 'B', q: { text: '🍎 Arătăm spre un măr. Ce întrebăm?', rostit: 'Arătăm spre un măr. Ce întrebăm?', var: ['Ce este?', 'Cine este?'], corect: 'Ce este?', bine: 'Bravo! Mărul este un lucru: întrebăm ce este.', rau: 'Pentru lucruri întrebăm: Ce este?' }, s: { obiecte: [{ k: 'd', e: '🍎', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: '👮 Arătăm spre polițist. Ce întrebăm?', rostit: 'Arătăm spre polițist. Ce întrebăm?', var: ['Ce este?', 'Cine este?'], corect: 'Cine este?', bine: 'Corect! Polițistul este o persoană: întrebăm cine este.', rau: 'Pentru oameni întrebăm: Cine este?' }, s: { obiecte: [{ k: 'd', e: '👮', x: 312, y: 140, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem spune și cum este. Este un balon. Balonul este roșu și ușor.', s: { obiecte: arata('🎈', 'Balonul este roșu și ușor.') } },
  { c: 'C', poza: 'bucuros', t: 'Este o pisică. Pisica este mică și pufoasă!', s: { obiecte: arata('🐱', 'Pisica este mică și pufoasă.') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte frumos! Ai spus ce este și cum este.' },
  { c: 'B', q: { text: '🍋 Ce este?', rostit: 'Ce este? Alege răspunsul potrivit.', var: ['Este o lămâie.', 'Este un măr.', 'Este o banană.'], corect: 'Este o lămâie.', bine: 'Da! Este o lămâie. Lămâia este galbenă și acră.', rau: 'Este o lămâie: galbenă și acră.' }, s: { obiecte: [{ k: 'd', e: '🍋', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: '☀️ Cum este soarele?', rostit: 'Cum este soarele?', var: ['cald și strălucitor', 'rece și ud', 'mic și pufos'], corect: 'cald și strălucitor', bine: 'Perfect! Soarele este cald și strălucitor.', rau: 'Soarele ne încălzește și strălucește: este cald și strălucitor.' }, s: { obiecte: [{ k: 'd', e: '☀️', x: 312, y: 140, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: pentru lucruri întrebăm ce este, pentru oameni întrebăm cine este.', s: { obiecte: [], card: { titlu: '⭐ Ce este? Cine este?', randuri: ['Lucruri, animale: Ce este?', 'Oameni: Cine este?', 'Spunem și cum este: balonul e roșu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pentru lucruri și animale: Ce este? Pentru oameni: Cine este?' });
  return [
    e('🚗 Ce este?', 'Ce este?', 'Este o mașină.', ['Este un tren.', 'Este o bicicletă.']),
    e('👩‍🏫 Cine este?', 'Cine este?', 'Este doamna învățătoare.', ['Este o carte.', 'Este un pom.']),
    e('🍦 Cum este înghețata?', 'Cum este înghețata?', 'rece și dulce', ['caldă și sărată', 'tare și grea']),
    e('🐘 Cum este elefantul?', 'Cum este elefantul?', 'mare și gri', ['mic și galben', 'ușor și pufos']),
    e('👴 Arătăm spre bunicul. Întrebăm:', 'Arătăm spre bunicul. Ce întrebăm?', 'Cine este?', ['Ce este?']),
    e('🌳 Arătăm spre un copac. Întrebăm:', 'Arătăm spre un copac. Ce întrebăm?', 'Ce este?', ['Cine este?']),
  ];
}
