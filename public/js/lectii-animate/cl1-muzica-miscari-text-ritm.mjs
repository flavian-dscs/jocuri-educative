// Muzică și mișcare, clasa I: Mișcări sugerate de text (o poezie originală cu mișcări) și de ritm (rar, repede, pauză). Profesor: Noti.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-miscari-text-ritm', titlu: 'Ne mișcăm după text și după ritm', icon: '🤸', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['1-muzica-miscari-text-ritm'] };
export const CAPITOLE = ['Pornim', 'Textul ne arată', 'Ritmul ne arată', 'Împreună', 'Regula'];

const POEZIE = coloanaCuv([['v1', '☀️ Sus, sus, soare mare,'], ['v2', '🌬️ Vânt ce bate-n zare,'], ['v3', '🌧️ Ploaia: pic, pic, pic,'], ['v4', '🌷 Floarea crește-un pic.']], 100, { m: 28 }, 66);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ne mișcăm după cuvintele unei poezii și după ritmul tobei.', s: { obiecte: rand([['text', '📜'], ['toba', '🥁'], ['dans', '🤸']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Am scris o poezie mică. Fiecare vers ne spune ce mișcare să facem. Ascultă: Sus, sus, soare mare, vânt ce bate-n zare, ploaia: pic, pic, pic, floarea crește-un pic.', s: { obiecte: POEZIE } },
  { c: 'B', poza: 'arata', t: 'La soare mare, ridicăm brațele și facem un cerc deasupra capului. La vânt, ne legănăm ca un copac.', s: { obiecte: cu(POEZIE, ['v1', 'v2'], { bg: '#fde68a', lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La ploaie, degetele coboară ca picăturile. La floare, ne ghemuim și creștem încet, până ne ridicăm în picioare.', s: { obiecte: cu(POEZIE, ['v3', 'v4'], { bg: '#bbf7d0', lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Floarea mea a crescut până în vârful degetelor!' },
  { c: 'B', q: { text: 'Versul spune: Ploaia: pic, pic, pic. Ce facem?', var: ['degetele coboară', 'sărim', 'ne învârtim'], corect: 'degetele coboară', bine: 'Corect! Degetele cad ca picăturile de ploaie.', rau: 'La ploaie, degetele coboară ca picăturile.' } },
  { c: 'B', q: { text: 'La versul cu vântul, ce mișcare facem?', var: ['ne legănăm', 'ne ghemuim', 'batem din picior'], corect: 'ne legănăm', bine: 'Bravo! Ne legănăm ca un copac în vânt.', rau: 'La vânt ne legănăm, ca un copac.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și ritmul ne arată cum să ne mișcăm. Când toba bate rar, facem pași mari și lenți, ca elefantul.', s: { obiecte: rand([['toba', '🥁', 'rar'], ['elefant', '🐘', 'pași mari']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Când toba bate repede, facem pași mici și grăbiți, ca șoricelul. Fiecare pas cade exact pe o bătaie.', s: { obiecte: rand([['toba', '🥁', 'repede'], ['soarece', '🐭', 'pași mici']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Toba bate repede. Ce pași facem?', var: ['mici și grăbiți', 'mari și lenți'], corect: 'mici și grăbiți', bine: 'Corect! Ca șoricelul.', rau: 'Când toba bate repede, facem pași mici și grăbiți.' } },
  { c: 'B', poza: 'arata', t: 'Când toba tace, e o pauză. Atunci ne oprim pe loc, ca statuile, până pornește din nou.', s: { obiecte: [{ k: 'statuie', e: '🗿', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Toba a tăcut. Ce facem?', var: ['ne oprim pe loc', 'alergăm mai tare', 'strigăm'], corect: 'ne oprim pe loc', bine: 'Bravo! La pauză stăm nemișcați.', rau: 'La pauză ne oprim pe loc, ca statuile.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum le punem împreună: spunem poezia pe bătaia tobei și facem mișcarea la fiecare vers. Patru versuri, patru mișcări!', s: { obiecte: cu(POEZIE, ['v1', 'v2', 'v3', 'v4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mișcarea mea e altfel decât a colegului?' },
  { c: 'B', poza: 'bucuros', t: 'E foarte bine! Fiecare poate inventa mișcarea lui, dacă se potrivește cu cuvintele și cu ritmul. Și avem grijă să nu-i atingem pe colegi.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: textul ne spune ce mișcare facem, iar ritmul ne spune cum: rar sau repede.', s: { obiecte: [], card: { titlu: '⭐ Mișcare pe text și ritm', randuri: ['Textul: ce mișcare facem', 'Rar: pași mari; repede: pași mici', 'Pauză: ne oprim ca statuile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cuvintele ne spun ce mișcare facem; ritmul ne spune dacă pașii sunt mari și rari sau mici și repezi. La pauză ne oprim.' });
  return [
    e('☀️ Versul spune: soare mare. Ce facem?', 'Versul spune: soare mare. Ce facem?', 'cerc cu brațele', ['ne ghemuim', 'dormim']),
    e('🐘 Toba bate rar. Pașii sunt...', 'Toba bate rar. Cum sunt pașii?', 'mari și lenți', ['mici și grăbiți']),
    e('Fiecare pas cade pe o...', null, 'bătaie', ['pauză', 'floare']),
    e('Când e pauză, ne...', null, 'oprim', ['grăbim', 'ascundem']),
    e('🌷 Floarea crește-un pic. Ce facem?', 'Versul spune: floarea crește un pic. Ce facem?', 'ne ridicăm încet', ['ne așezăm', 'sărim']),
    e('Mișcarea o alegem după text și după...', null, 'ritm', ['vreme', 'culoare']),
  ];
}
