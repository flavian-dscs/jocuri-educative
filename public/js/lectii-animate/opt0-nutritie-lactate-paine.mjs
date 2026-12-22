// Educație nutrițională (opțional), clasa pregătitoare: Laptele, lactatele și pâinea. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-lactate-paine', titlu: 'Laptele, lactatele și pâinea', icon: '🥛', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-lactate-si-paine'] };
export const CAPITOLE = ['Pornim', 'Laptele', 'Lactatele', 'Pâinea', 'Regula'];

const LACTATE = rand([['iaurt', '🥣', 'iaurt'], ['batut', '🥛', 'lapte bătut'], ['branza', '🧀', 'brânză dulce']], 150, { m: 90 });
const DIN_FAINA = rand([['chifla', '🥯', 'chiflă'], ['lipie', '🫓', 'lipie'], ['covrig', '🥨', 'covrig']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre lapte și despre pâine.' },
  { c: 'C', poza: 'gandeste', t: 'De unde vine laptele?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Laptele vine de la vacă sau de la capră.', s: { obiecte: rand([['vaca', '🐄', 'vacă'], ['lapte', '🥛', 'lapte'], ['capra', '🐐', 'capră']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Laptele ne ajută să avem oase și dinți puternici.', s: { obiecte: rand([['lapte', '🥛', 'lapte'], ['dinti', '🦷', 'dinți'], ['os', '🦴', 'oase']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De la ce animale avem lapte?', var: ['de la vacă și capră', 'de la pisică și câine', 'de la pește și găină'], corect: 'de la vacă și capră', bine: 'Corect! Laptele vine de la vacă și de la capră.', rau: 'Laptele pe care îl bem vine de la vacă și de la capră.' }, s: { obiecte: [{ k: 'lapte', e: '🥛', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Din lapte se fac lactatele: iaurtul, laptele bătut și brânza dulce.', s: { obiecte: LACTATE } },
  { c: 'C', poza: 'gandeste', t: 'Brânza este tot din lapte?' },
  { c: 'B', poza: 'arata', t: 'Da! Și iaurtul, și brânza sunt făcute din lapte.', s: { obiecte: cu(LACTATE, ['iaurt', 'branza'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre ele este un lactat?', var: ['iaurtul', 'mărul', 'pâinea'], corect: 'iaurtul', bine: 'Bravo! Iaurtul se face din lapte.', rau: 'Iaurtul este un lactat, se face din lapte.' }, s: { obiecte: rand([['iaurt', '🥣'], ['mar', '🍎'], ['paine', '🍞']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Lactatele le ținem în frigider, ca să rămână proaspete.', s: { obiecte: [{ k: 'frig', box: true, w: '🧊 frigider', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 90, m: 30 }, ...rand([['iaurt', '🥣'], ['batut', '🥛'], ['branza', '🧀']], 210, { m: 70 })] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pâinea se face din făină. Făina se face din grâu.', s: { obiecte: rand([['grau', '🌾', 'grâu'], ['faina', '⚪', 'făină'], ['paine', '🍞', 'pâine']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Avem pâine albă și pâine integrală. Pâinea integrală e mai închisă la culoare.', s: { obiecte: [{ k: 'alba', box: true, w: 'pâine albă', bg: '#fff8e1', c: '#5d4037', x: 200, y: 150, m: 30 }, { k: 'integrala', box: true, w: 'pâine integrală', bg: '#6d4c41', c: '#fff', x: 424, y: 150, m: 30 }] } },
  { c: 'B', poza: 'arata', t: 'Pâinea integrală ne ține sătui mai mult timp.', s: { obiecte: [{ k: 'integrala', box: true, w: 'pâine integrală', bg: '#6d4c41', c: '#fff', x: 312, y: 150, m: 34, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Din făină se fac și chifle, lipii și covrigi.', s: { obiecte: DIN_FAINA } },
  { c: 'B', q: { text: 'Din ce se face pâinea?', var: ['din făină', 'din lapte', 'din ouă'], corect: 'din făină', bine: 'Corect! Pâinea se face din făină de grâu.', rau: 'Pâinea se face din făină, iar făina din grâu.' }, s: { obiecte: [{ k: 'paine', e: '🍞', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Care dintre ele se face din făină?', var: ['covrigul', 'iaurtul', 'brânza'], corect: 'covrigul', bine: 'Bravo! Covrigul se face din făină.', rau: 'Covrigul se face din făină, ca pâinea.' }, s: { obiecte: rand([['covrig', '🥨'], ['iaurt', '🥣'], ['branza', '🧀']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Acasă, la micul dejun, caută un lactat și ceva din făină. Spune-le cu voce tare!', s: { obiecte: rand([['iaurt', '🥣'], ['plus', '➕'], ['paine', '🍞']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu aleg iaurt și o felie de pâine!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Lapte și pâine', randuri: ['Laptele: de la vacă și capră', 'Lactate: iaurt, lapte bătut, brânză', 'Din făină: pâine, chifle, lipii, covrigi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Lactatele se fac din lapte. Pâinea, chiflele, lipiile și covrigii se fac din făină.' });
  return [
    e('🐐 Capra ne dă...', 'lapte', ['ouă', 'miere']),
    e('🧀 Brânza se face din...', 'lapte', ['făină', 'mere']),
    e('🥨 Covrigul se face din...', 'făină', ['lapte', 'carne']),
    e('Care este un lactat?', 'iaurtul', ['chifla', 'morcovul']),
    e('🌾 Făina se face din...', 'grâu', ['lapte', 'nisip']),
    e('Laptele ne ajută să avem...', 'oase puternice', ['ochi albaștri', 'păr lung']),
    e('Pâinea mai închisă la culoare este...', 'integrală', ['albă', 'dulce']),
    e('Lactatele le ținem...', 'în frigider', ['la soare', 'pe calorifer']),
    e('Laptele bătut este...', 'un lactat', ['o pâine', 'un fruct']),
  ];
}
