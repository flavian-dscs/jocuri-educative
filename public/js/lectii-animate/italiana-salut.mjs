// Limba italiană, clasa I: Salutul și politețea. Profesor: Feni.
import { coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'italiana-salut', titlu: 'Ciao! Salutul în italiană', icon: '🇮🇹', clasa: 1, materie: 'italiana', mascota: 'feni', limba: 'it', catalog: '1-italiana-salut', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-saluturile-zilei'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Ciao', 'Buongiorno', 'Arrivederci', 'Grazie', 'per favore', 'sì', 'no', 'Molto bene', 'Perfetto'];
export const CAPITOLE = ['Pornim', 'Salutăm', 'Politețea', 'Regula'];

const SOARE = { k: 'soare', e: '☀️', l: 'Buongiorno!', x: 170, y: 110, m: 84 };
const MANA = { k: 'mana', e: '👋', l: 'Ciao!', x: 454, y: 110, m: 84 };
const PA = { k: 'pa', e: '🚪', l: 'Arrivederci!', x: 312, y: 290, m: 76 };
const CUVINTE = coloanaCuv([['grazie', 'Grazie = mulțumesc'], ['perfavore', 'Per favore = te rog'], ['si', 'Sì = da · No = nu']], 90, {}, 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Ciao, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi învățăm să salutăm în italiană.' },
  { c: 'C', poza: 'bucuros', t: 'Ciao! Îl știu, îl spun și eu!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Buongiorno înseamnă bună ziua. Îl spunem dimineața și ziua, când intrăm undeva sau întâlnim pe cineva.', s: { obiecte: [SOARE] } },
  { c: 'B', poza: 'arata', t: 'Prietenilor le spunem mai simplu: Ciao! Adică: salut.', s: { obiecte: [SOARE, MANA] } },
  { c: 'B', poza: 'arata', t: 'Iar când plecăm, spunem: Arrivederci! Adică: la revedere.', s: { obiecte: [SOARE, MANA, PA] } },
  { c: 'B', q: { text: 'Ce spui în italiană când pleci?', rostit: 'Ce spui în italiană când pleci?', var: ['Arrivederci!', 'Buongiorno!', 'Grazie!'], corect: 'Arrivederci!', bine: 'Molto bene! Arrivederci înseamnă la revedere.', rau: 'Când plecăm, spunem Arrivederci, adică la revedere.' }, s: { obiecte: cu([SOARE, MANA, PA], 'pa', { lumina: true, l: '?' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cuvintele politicoase. Grazie înseamnă mulțumesc. Iar când cerem ceva, spunem: per favore, adică te rog.', s: { obiecte: CUVINTE } },
  { c: 'C', poza: 'gandeste', t: 'Și cum spun da și nu?' },
  { c: 'B', poza: 'bucuros', t: 'Da se spune sì, iar nu se spune no. Ușor, nu-i așa?', s: { obiecte: cu(CUVINTE, 'si', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă „Grazie”?', rostit: 'Ce înseamnă grazie?', var: ['mulțumesc', 'te rog', 'bună ziua'], corect: 'mulțumesc', bine: 'Bravo! Grazie înseamnă mulțumesc.', rau: 'Grazie înseamnă mulțumesc.' }, s: { obiecte: cu(CUVINTE, 'grazie', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum saluți dimineața, la școală?', rostit: 'Cum saluți dimineața, la școală?', var: ['Buongiorno!', 'Arrivederci!', 'No!'], corect: 'Buongiorno!', bine: 'Perfetto! Buongiorno înseamnă bună ziua.', rau: 'Dimineața spunem Buongiorno, adică bună ziua.' }, s: { obiecte: [{ ...SOARE, x: 312 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm cuvintele magice în italiană.', s: { obiecte: [], card: { titlu: '⭐ Ciao!', randuri: ['Buongiorno – bună ziua, Ciao – salut', 'Arrivederci – la revedere', 'Grazie – mulțumesc, per favore – te rog'] } } },
  { c: 'B', poza: 'bucuros', t: 'Molto bene, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Buongiorno – bună ziua, Ciao – salut, Arrivederci – la revedere, Grazie – mulțumesc, per favore – te rog, sì – da, no – nu' });
  return [
    e('Buongiorno = ?', 'Ce înseamnă buongiorno?', 'bună ziua', ['la revedere', 'mulțumesc']),
    e('mulțumesc = ?', 'Cum se spune în italiană mulțumesc?', 'Grazie', ['Ciao', 'No']),
    e('Arrivederci = ?', 'Ce înseamnă arrivederci?', 'la revedere', ['te rog', 'da']),
    e('da = ?', 'Cum se spune în italiană da?', 'sì', ['no', 'grazie']),
    e('te rog = ?', 'Cum se spune în italiană te rog?', 'Per favore', ['Arrivederci', 'Ciao']),
    e('Ciao = ?', 'Ce înseamnă ciao?', 'salut', ['noapte bună', 'mulțumesc']),
  ];
}
