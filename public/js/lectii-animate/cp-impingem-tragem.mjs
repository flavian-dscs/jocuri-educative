// Matematică și explorarea mediului, clasa pregătitoare: Forțe și mișcare; efecte observabile ale forțelor – împingere, tragere. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-impingem-tragem', titlu: 'Împingem și tragem: ce fac forțele', icon: '🛷', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-impingem-tragem'] };
export const CAPITOLE = ['Pornim', 'Împingem, tragem', 'Mai tare', 'În joacă', 'Regula'];

const scena = (copil, sageata, lucru, eticheta) => [{ k: 'c', e: copil, x: 170, y: 150, m: 100 }, { k: 's', e: sageata, x: 312, y: 150, m: 70 }, { k: 'o', e: lucru, x: 454, y: 150, m: 100 }, { k: 'w', w: eticheta, box: true, m: 26, x: 312, y: 290, bg: '#fde68a' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce se întâmplă când împingem și când tragem lucrurile.' },
  { c: 'C', poza: 'bucuros', t: 'Eu împing leagănul și trag sania!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când împingem, lucrul se îndepărtează de noi. Așa împingem căruciorul, ușa sau mingea cu piciorul.', s: { obiecte: scena('🧒', '➡️', '🛒', 'împingem: pleacă de la noi') } },
  { c: 'B', poza: 'arata', t: 'Când tragem, lucrul vine spre noi. Așa tragem sania, sertarul sau o frânghie.', s: { obiecte: scena('🧒', '⬅️', '🛷', 'tragem: vine spre noi') } },
  { c: 'B', q: { text: '🛷 Ce facem cu sania ca să vină după noi?', rostit: 'Ce facem cu sania ca să vină după noi?', var: ['o tragem', 'o împingem'], corect: 'o tragem', bine: 'Bravo! Tragem sania de sfoară.', rau: 'Sania vine după noi când o tragem de sfoară.' } },
  { c: 'B', q: { text: '⚽ Lovim mingea cu piciorul. Ce facem?', rostit: 'Lovim mingea cu piciorul. Ce facem?', var: ['o împingem', 'o tragem'], corect: 'o împingem', bine: 'Corect! Mingea pleacă de la noi: o împingem.', rau: 'Mingea se îndepărtează de noi, deci o împingem.' }, s: { obiecte: scena('🧒', '➡️', '⚽', 'lovim mingea') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când împingem sau tragem, lucrurile pornesc, se opresc, merg mai repede sau își schimbă drumul. Cu cât împingem mai tare, cu atât mingea merge mai departe.', s: { obiecte: [
    { k: 'c', e: '🦶', x: 70, y: 110, m: 60 }, { k: 'o', e: '⚽', x: 200, y: 110, m: 50 }, { k: 'w', w: 'încet', box: true, m: 20, x: 200, y: 160, bg: '#fde68a' },
    { k: 'c2', e: '🦶', x: 70, y: 250, m: 60 }, { k: 'o2', e: '⚽', x: 540, y: 250, m: 50 }, { k: 'w2', w: 'tare', box: true, m: 20, x: 540, y: 300, bg: '#fde68a' }] } },
  { c: 'B', q: { text: 'Cum ajunge mingea mai departe?', var: ['dacă o lovim mai tare', 'dacă o lovim mai încet'], corect: 'dacă o lovim mai tare', bine: 'Bravo! Mai tare înseamnă mai departe.', rau: 'Cu cât lovim mai tare, cu atât mingea merge mai departe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La jocul de-a frânghia, două echipe trag de capetele frânghiei. Câștigă echipa care trage mai tare.', s: { obiecte: [{ k: 'c', e: '🧒🧒', x: 120, y: 150, m: 64 }, { k: 's', w: '━━━━━━', x: 312, y: 150, m: 40, c: '#d4a373' }, { k: 'o', e: '🧒🧒', x: 504, y: 150, m: 64 }] } },
  { c: 'B', q: { text: '🗄️ Deschidem un sertar. Ce facem?', rostit: 'Deschidem un sertar. Ce facem?', var: ['îl tragem', 'îl împingem'], corect: 'îl tragem', bine: 'Corect! Sertarul vine spre noi: îl tragem.', rau: 'Sertarul se deschide spre noi, deci îl tragem.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: împingem ca lucrul să plece de la noi, tragem ca lucrul să vină spre noi.', s: { obiecte: [], card: { titlu: '⭐ Împingem și tragem', randuri: ['Împingem: lucrul se depărtează.', 'Tragem: lucrul vine spre noi.', 'Mai tare → mai departe, mai repede'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Împingem: pleacă de la noi. Tragem: vine spre noi.' });
  return [
    e('Închidem sertarul. Îl:', 'împingem', ['tragem']),
    e('Pornim leagănul cu mâinile, din spate. Îl:', 'împingem', ['tragem']),
    e('Mingea lovită mai tare merge:', 'mai departe', ['mai aproape']),
    e('Ca să deschidem ușa spre noi, o:', 'tragem', ['împingem']),
    e('Căruciorul de la magazin îl:', 'împingem', ['tragem de sfoară']),
    e('La jocul de-a frânghia câștigă cine:', 'trage mai tare', ['stă pe loc', 'trage mai încet']),
  ];
}
