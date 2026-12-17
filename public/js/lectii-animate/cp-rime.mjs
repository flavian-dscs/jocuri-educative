// Comunicare în limba română, clasa pregătitoare: Cuvinte care rimează. Profesor: Bipo.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-rime', titlu: 'Cuvinte care rimează', icon: '🎵', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-rime'] };
export const CAPITOLE = ['Pornim', 'Rima', 'Încearcă tu', 'Regula'];

// două desene cu cuvintele lor dedesubt; sfârșitul comun e scris cu galben
const pereche = (a, b, alt = {}) => [
  { k: `${a[0]}e`, e: a[1], x: 208, y: 110, m: 110 },
  { k: `${b[0]}e`, e: b[1], x: 416, y: 110, m: 110 },
  ...randCuv([[`${a[0]}w`, a[2]], [`${b[0]}w`, b[2]]], 245, alt),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm cu cuvinte care sună la fel la sfârșit. Ele rimează.' },
  { c: 'C', poza: 'gandeste', t: 'Ca în poezii și în cântece?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ascultă: pisică și furnică. Amândouă se termină la fel: ică. Pisică, furnică. Ele rimează!', s: { obiecte: pereche(['pis', '🐱', 'pisică'], ['fur', '🐜', 'furnică']) } },
  { c: 'B', poza: 'arata', t: 'Încă o pereche: soare și floare. Soare, floare. Și ele rimează!', s: { obiecte: pereche(['soa', '☀️', 'soare'], ['flo', '🌸', 'floare']) } },
  { c: 'B', q: { text: 'Ce rimează cu „ceas”?', rostit: 'Ce cuvânt rimează cu ceas?', var: ['nas', 'pom', 'lup'], corect: 'nas', bine: 'Bravo! Ceas și nas sună la fel la sfârșit.', rau: 'Ascultă sfârșitul: ceas, nas. Ele rimează.' }, s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 130, m: 130 }] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Am găsit și eu: melc și… telc? Nu, telc nu e un cuvânt!' },
  { c: 'B', poza: 'arata', t: 'Ha, ha! Așa e, trebuie să fie cuvinte adevărate. Uite: lapte și noapte. Lapte, noapte!', s: { obiecte: pereche(['lap', '🥛', 'lapte'], ['noa', '🌙', 'noapte']) } },
  { c: 'B', q: { text: 'Ce rimează cu „casă”?', rostit: 'Ce cuvânt rimează cu casă?', var: ['masă', 'pom', 'car'], corect: 'masă', bine: 'Corect! Casă și masă rimează.', rau: 'Casă, masă: amândouă se termină la fel.' }, s: { obiecte: [{ k: 'casa', e: '🏠', x: 312, y: 130, m: 130 }] } },
  { c: 'B', q: { text: 'Ce rimează cu „ploaie”?', rostit: 'Ce cuvânt rimează cu ploaie?', var: ['bucătărie', 'cămilă', 'tigaie'], corect: 'tigaie', bine: 'Perfect! Ploaie și tigaie rimează.', rau: 'Ploaie, tigaie: amândouă se termină la fel.' }, s: { obiecte: [{ k: 'ploaie', e: '🌧️', x: 312, y: 130, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot face și eu o poezie: Am un melc, mic și roșcat, Și-l iubesc nespus de… mult! Hmm, n-a rimat!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Încearcă: Am un melc, mic și roșcat, Stă cuminte lângă pat!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: cuvintele care rimează sună la fel la sfârșit.', s: { obiecte: [], card: { titlu: '⭐ Rima', randuri: ['Ascultăm sfârșitul cuvintelor.', 'Dacă sună la fel, ele rimează.', 'Soare, floare. Casă, masă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect, alte) => ({ q: `Ce rimează cu: ${emoji} ${cuv}?`, rostit: `Ce rimează cu ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Ascultă sfârșitul cuvintelor: trebuie să sune la fel.' });
  return [
    e('🐻', 'urs', 'curs', ['pește', 'lună']),
    e('🍐', 'pară', 'vară', ['pom', 'leu']),
    e('🐟', 'pește', 'crește', ['casă', 'nor']),
    e('🌳', 'pom', 'om', ['mare', 'cal']),
    e('🐭', 'șoricel', 'inel', ['brad', 'lună']),
    e('🌙', 'lună', 'mână', ['ceas', 'sac']),
  ];
}
