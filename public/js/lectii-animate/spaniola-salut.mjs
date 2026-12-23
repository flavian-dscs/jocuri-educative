// Limba spaniolă, clasa I: Salutul și politețea. Profesor: Feni.
import { coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'spaniola-salut', titlu: '¡Hola! Salutul în spaniolă', icon: '🇪🇸', clasa: 1, materie: 'spaniola', mascota: 'feni', limba: 'es', catalog: '1-spaniola-salut', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-saluturile-zilei'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hola', 'Buenos días', 'Adiós', 'Gracias', 'por favor', 'sí', 'no', 'Muy bien', 'Perfecto'];
export const CAPITOLE = ['Pornim', 'Salutăm', 'Politețea', 'Regula'];

const SOARE = { k: 'soare', e: '☀️', l: '¡Buenos días!', x: 170, y: 110, m: 84 };
const MANA = { k: 'mana', e: '👋', l: '¡Hola!', x: 454, y: 110, m: 84 };
const PA = { k: 'pa', e: '🚪', l: '¡Adiós!', x: 312, y: 290, m: 76 };
const CUVINTE = coloanaCuv([['gracias', 'Gracias = mulțumesc'], ['porfavor', 'Por favor = te rog'], ['si', 'Sí = da · No = nu']], 90, {}, 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hola, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi învățăm să salutăm în spaniolă.' },
  { c: 'C', poza: 'bucuros', t: 'Hola! Ce cuvânt vesel!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hola înseamnă salut. În spaniolă îl spunem oricui: prietenilor, vecinilor, doamnei învățătoare.', s: { obiecte: [MANA] } },
  { c: 'B', poza: 'arata', t: 'Dimineața mai putem spune: Buenos días! Adică: bună dimineața.', s: { obiecte: [SOARE, MANA] } },
  { c: 'B', poza: 'arata', t: 'Iar când plecăm, spunem: Adiós! Adică: la revedere.', s: { obiecte: [SOARE, MANA, PA] } },
  { c: 'B', q: { text: 'Ce spui în spaniolă când pleci?', rostit: 'Ce spui în spaniolă când pleci?', var: ['¡Adiós!', '¡Hola!', '¡Gracias!'], corect: '¡Adiós!', bine: 'Muy bien! Adiós înseamnă la revedere.', rau: 'Când plecăm, spunem Adiós, adică la revedere.' }, s: { obiecte: cu([SOARE, MANA, PA], 'pa', { lumina: true, l: '?' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cuvintele politicoase. Gracias înseamnă mulțumesc. Iar când cerem ceva, spunem: por favor, adică te rog.', s: { obiecte: CUVINTE } },
  { c: 'C', poza: 'gandeste', t: 'Și cum spun da și nu?' },
  { c: 'B', poza: 'bucuros', t: 'Da se spune sí, iar nu se spune no. Ușor, nu-i așa?', s: { obiecte: cu(CUVINTE, 'si', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă „Gracias”?', rostit: 'Ce înseamnă gracias?', var: ['mulțumesc', 'te rog', 'bună dimineața'], corect: 'mulțumesc', bine: 'Bravo! Gracias înseamnă mulțumesc.', rau: 'Gracias înseamnă mulțumesc.' }, s: { obiecte: cu(CUVINTE, 'gracias', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum saluți dimineața, la școală?', rostit: 'Cum saluți dimineața, la școală?', var: ['¡Buenos días!', '¡Adiós!', '¡No!'], corect: '¡Buenos días!', bine: 'Perfecto! Buenos días înseamnă bună dimineața.', rau: 'Dimineața spunem Buenos días, adică bună dimineața.' }, s: { obiecte: [{ ...SOARE, x: 312 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm cuvintele magice în spaniolă.', s: { obiecte: [], card: { titlu: '⭐ ¡Hola!', randuri: ['Hola – salut, Buenos días – bună dimineața', 'Adiós – la revedere', 'Gracias – mulțumesc, por favor – te rog'] } } },
  { c: 'B', poza: 'bucuros', t: 'Muy bien, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hola – salut, Buenos días – bună dimineața, Adiós – la revedere, Gracias – mulțumesc, por favor – te rog, sí – da, no – nu' });
  return [
    e('Hola = ?', 'Ce înseamnă hola?', 'salut', ['la revedere', 'mulțumesc']),
    e('mulțumesc = ?', 'Cum se spune în spaniolă mulțumesc?', 'Gracias', ['Hola', 'No']),
    e('Adiós = ?', 'Ce înseamnă adiós?', 'la revedere', ['te rog', 'da']),
    e('da = ?', 'Cum se spune în spaniolă da?', 'sí', ['no', 'gracias']),
    e('te rog = ?', 'Cum se spune în spaniolă te rog?', 'Por favor', ['Adiós', 'Hola']),
    e('Buenos días = ?', 'Ce înseamnă buenos días?', 'bună dimineața', ['noapte bună', 'la revedere']),
  ];
}
