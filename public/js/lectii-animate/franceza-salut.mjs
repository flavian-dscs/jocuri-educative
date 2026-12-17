// Limba franceză, clasa I: Salutul și politețea. Profesor: Feni.
import { coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'franceza-salut', titlu: 'Bonjour! Salutul în franceză', icon: '🇫🇷', clasa: 1, materie: 'franceza', mascota: 'feni', limba: 'fr', catalog: '1-franceza-salut', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-saluturile-zilei'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Bonjour', 'Au revoir', 'Merci', 's’il vous plaît', 'oui', 'non', 'Très bien', 'Parfait'];
export const CAPITOLE = ['Pornim', 'Salutăm', 'Politețea', 'Regula'];

const SOARE = { k: 'soare', e: '☀️', l: 'Bonjour!', x: 170, y: 110, m: 84 };
const MANA = { k: 'mana', e: '👋', l: 'Salut!', x: 454, y: 110, m: 84 };
const PA = { k: 'pa', e: '🚪', l: 'Au revoir!', x: 312, y: 290, m: 76 };
const CUVINTE = coloanaCuv([['merci', 'Merci = mulțumesc'], ['svp', 'S’il vous plaît = vă rog'], ['oui', 'Oui = da · Non = nu']], 90, {}, 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bonjour, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi învățăm să salutăm în franceză.' },
  { c: 'C', poza: 'bucuros', t: 'Bonjour! Sună frumos!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bonjour înseamnă bună ziua. Îl spunem dimineața și ziua, când intrăm undeva sau întâlnim pe cineva.', s: { obiecte: [SOARE] } },
  { c: 'B', poza: 'arata', t: 'Prietenilor le putem spune mai simplu: Salut! La fel ca la noi.', s: { obiecte: [SOARE, MANA] } },
  { c: 'B', poza: 'arata', t: 'Iar când plecăm, spunem: Au revoir! Adică: la revedere.', s: { obiecte: [SOARE, MANA, PA] } },
  { c: 'B', q: { text: 'Ce spui în franceză când pleci?', rostit: 'Ce spui în franceză când pleci?', var: ['Au revoir!', 'Bonjour!', 'Merci!'], corect: 'Au revoir!', bine: 'Très bien! Au revoir înseamnă la revedere.', rau: 'Când plecăm, spunem Au revoir, adică la revedere.' }, s: { obiecte: cu([SOARE, MANA, PA], 'pa', { lumina: true, l: '?' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cuvintele politicoase. Merci înseamnă mulțumesc. Iar când cerem ceva, spunem: s’il vous plaît, adică vă rog.', s: { obiecte: CUVINTE } },
  { c: 'C', poza: 'gandeste', t: 'Și cum spun da și nu?' },
  { c: 'B', poza: 'bucuros', t: 'Da se spune oui, iar nu se spune non. Ușor, nu-i așa?', s: { obiecte: cu(CUVINTE, 'oui', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă „Merci”?', rostit: 'Ce înseamnă merci?', var: ['mulțumesc', 'vă rog', 'bună ziua'], corect: 'mulțumesc', bine: 'Bravo! Merci înseamnă mulțumesc.', rau: 'Merci înseamnă mulțumesc.' }, s: { obiecte: cu(CUVINTE, 'merci', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum saluți dimineața, la școală?', rostit: 'Cum saluți dimineața, la școală?', var: ['Bonjour!', 'Au revoir!', 'Non!'], corect: 'Bonjour!', bine: 'Parfait! Bonjour înseamnă bună ziua.', rau: 'Dimineața spunem Bonjour, adică bună ziua.' }, s: { obiecte: [{ ...SOARE, x: 312 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm cuvintele magice în franceză.', s: { obiecte: [], card: { titlu: '⭐ Bonjour!', randuri: ['Bonjour – bună ziua, Salut – salut', 'Au revoir – la revedere', 'Merci – mulțumesc, s’il vous plaît – vă rog'] } } },
  { c: 'B', poza: 'bucuros', t: 'Très bien, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bonjour – bună ziua, Au revoir – la revedere, Merci – mulțumesc, s’il vous plaît – vă rog, oui – da, non – nu' });
  return [
    e('Bonjour = ?', 'Ce înseamnă bonjour?', 'bună ziua', ['la revedere', 'mulțumesc']),
    e('mulțumesc = ?', 'Cum se spune în franceză mulțumesc?', 'Merci', ['Salut', 'Non']),
    e('Au revoir = ?', 'Ce înseamnă au revoir?', 'la revedere', ['vă rog', 'da']),
    e('da = ?', 'Cum se spune în franceză da?', 'oui', ['non', 'merci']),
    e('vă rog = ?', 'Cum se spune în franceză vă rog?', 'S’il vous plaît', ['Au revoir', 'Bonjour']),
    e('non = ?', 'Ce înseamnă non?', 'nu', ['da', 'salut']),
  ];
}
