// Comunicare în limba română, clasa a II-a: cuvinte care se scriu la fel, dar înseamnă altceva (fără terminologie),
// mai departe decât la clasa I: lună, sare, leu, mare, ac, bancă; același cuvânt de două ori în aceeași propoziție;
// ghicitori cu două înțelesuri; propoziția ne arată înțelesul. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-aceeasi-forma', titlu: 'Același cuvânt, alt înțeles', icon: '🌙', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/spanzuratoarea/', programa: ['2-romana-aceeasi-forma'] };
export const CAPITOLE = ['Pornim', 'Cuvinte noi', 'De două ori', 'Ghicitori', 'Regula'];

// cuvântul sus, iar dedesubt cele două lucruri pe care le numește
const doua = (cuv, [e1, l1], [e2, l2], lumina = null) => [
  { k: 'cuv', w: cuv, box: true, bg: '#fde68a', m: 40, x: 312, y: 60 },
  { k: 'st', e: e1, l: l1, x: 170, y: 200, m: 100, lumina: lumina === 0 },
  { k: 'dr', e: e2, l: l2, x: 454, y: 200, m: 100, lumina: lumina === 1 },
];
const prop = (w) => ({ k: 'prop', w, box: true, m: 26, x: 312, y: 350 });
const LUNA = doua('lună', ['🌙', 'pe cer'], ['📅', 'a anului']);
const SARE = doua('sare', ['🧂', 'de mâncare'], ['🐇', 'iepurele sare']);
const LEU = doua('leu', ['🦁', 'animalul'], ['💵', 'banul']);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi ai cunoscut cuvinte care se scriu la fel, dar înseamnă altceva. Azi găsim altele noi și le punem în propoziții.' },
  { c: 'C', poza: 'bucuros', t: 'Țin minte! Broasca din baltă și broasca ușii!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bravo! Uite cuvântul lună. Luna strălucește noaptea pe cer. Dar ianuarie, februarie sau mai sunt și ele luni ale anului.', s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Cuvântul sare. Sarea o punem în mâncare. Dar și iepurele sare peste un buștean.', s: { obiecte: SARE } },
  { c: 'B', poza: 'arata', t: 'Cuvântul leu. Leul este regele animalelor. Dar leul este și banul țării noastre.', s: { obiecte: LEU } },
  { c: 'B', q: { text: 'Am cumpărat o gumă cu doi lei. Care leu?', rostit: 'Am cumpărat o gumă cu doi lei. Despre ce leu este vorba?', var: ['banul', 'animalul'], corect: 'banul', bine: 'Corect! Cu lei, adică cu bani, cumpărăm lucruri.', rau: 'Am cumpărat ceva, deci e vorba de bani: leul este banul nostru.' }, s: { obiecte: [...LEU, prop('Am cumpărat o gumă cu doi lei.')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori același cuvânt apare de două ori în aceeași propoziție, cu înțelesuri diferite. Citește: Iepurele sare peste sacul cu sare.', s: { obiecte: [...SARE, prop('Iepurele sare peste sacul cu sare.')] } },
  { c: 'C', poza: 'bucuros', t: 'Primul sare înseamnă că face o săritură. Al doilea e sarea din bucătărie!', s: { obiecte: [...doua('sare', ['🧂', 'de mâncare'], ['🐇', 'iepurele sare'], 1), prop('Iepurele sare peste sacul cu sare.')] } },
  { c: 'B', poza: 'arata', t: 'Încă una: Marea este foarte mare. Prima dată e marea cu valuri. A doua oară înseamnă că e uriașă.', s: { obiecte: [...doua('mare', ['🌊', 'marea'], ['🐘', 'uriaș']), prop('Marea este foarte mare.')] } },
  { c: 'B', q: { text: 'În luna mai, luna este plină. Ce înseamnă al doilea „luna”?', rostit: 'În luna mai, luna este plină. Ce înseamnă a doua oară cuvântul lună?', var: ['pe cer', 'a anului'], corect: 'pe cer', bine: 'Bravo! Luna mai este a anului, iar luna plină strălucește pe cer.', rau: 'Prima dată e luna mai, din an. A doua oară e luna plină de pe cer.' }, s: { obiecte: [...LUNA, prop('În luna mai, luna este plină.')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai la ghicitori! Ghicește cuvântul cu două înțelesuri: Cu el cos un nasture, dar îl are și ariciul în spinare.', s: { obiecte: [{ k: 'cuv', w: '?', box: true, bg: '#fde68a', m: 40, x: 312, y: 60 }, { k: 'st', e: '🪡', l: 'cos un nasture', x: 170, y: 200, m: 100 }, { k: 'dr', e: '🦔', l: 'ariciul', x: 454, y: 200, m: 100 }] } },
  { c: 'B', q: { text: 'Ce cuvânt este?', rostit: 'Cu el cos un nasture, dar îl are și ariciul în spinare. Ce cuvânt este?', var: ['acul', 'firul', 'nasturele'], corect: 'acul', bine: 'Corect! Acul de cusut și acele ariciului.', rau: 'Este acul: cu acul cosem, iar ariciul are ace în spinare.' } },
  { c: 'B', poza: 'arata', t: 'Încă o ghicitoare: Pe ea ne odihnim în parc, dar tot ea ne păstrează banii.', s: { obiecte: [{ k: 'cuv', w: '?', box: true, bg: '#fde68a', m: 40, x: 312, y: 60 }, { k: 'st', e: '🌳', l: 'în parc', x: 170, y: 200, m: 100 }, { k: 'dr', e: '🏦', l: 'păstrează banii', x: 454, y: 200, m: 100 }] } },
  { c: 'B', q: { text: 'Ce cuvânt este?', rostit: 'Pe ea ne odihnim în parc, dar tot ea ne păstrează banii. Ce cuvânt este?', var: ['banca', 'scaunul', 'casa'], corect: 'banca', bine: 'Bravo! Banca din parc și banca unde se păstrează banii.', rau: 'Este banca: stăm pe o bancă în parc, iar banii se păstrează la bancă.' }, s: { obiecte: doua('bancă', ['🌳', 'din parc'], ['🏦', 'pentru bani']) } },
  { c: 'B', poza: 'bucuros', t: 'Ca să știm ce înțeles are cuvântul, citim toată propoziția. Cuvintele din jur ne dau indiciul.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: același cuvânt poate avea înțelesuri diferite. Propoziția ne arată care este.', s: { obiecte: [], card: { titlu: '⭐ Același cuvânt, alt înțeles', randuri: ['lună: pe cer · a anului', 'sare: de mâncare · iepurele sare', 'leu: animalul · banul; bancă: din parc · pentru bani'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citește toată propoziția: cuvintele din jur îți arată înțelesul.' });
  return [
    e('Mama pune sare în supă. Care sare?', 'Mama pune sare în supă. Despre ce sare este vorba?', 'de mâncare', ['iepurele sare']),
    e('Leul a răcnit în junglă. Care leu?', 'Leul a răcnit în junglă. Despre ce leu este vorba?', 'animalul', ['banul']),
    e('Decembrie este ultima lună a anului. Care lună?', 'Decembrie este ultima lună a anului. Despre ce lună este vorba?', 'a anului', ['pe cer']),
    e('Bunica a pus ața în ac. Care ac?', 'Bunica a pus ața în ac. Despre ce ac este vorba?', 'de cusut', ['al ariciului']),
    e('Ne-am așezat pe o bancă în parc. Care bancă?', 'Ne-am așezat pe o bancă în parc. Despre ce bancă este vorba?', 'din parc', ['pentru bani']),
    e('Ce ne ajută să aflăm înțelesul unui cuvânt?', null, 'toată propoziția', ['prima literă', 'culoarea lui']),
  ];
}
