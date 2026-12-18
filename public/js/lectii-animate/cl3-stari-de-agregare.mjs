// Științe ale naturii, clasa a III-a: Stările de agregare – solid, lichid, gaz, recunoscute după formă și volum; experimente cu aerul; aceeași substanță în stări diferite. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-stari-de-agregare', titlu: 'Solid, lichid, gaz: stările de agregare', icon: '🧊', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-stari-de-agregare'] };
export const CAPITOLE = ['Pornim', 'Solidele', 'Lichidele', 'Gazele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const SORTARE = [
  et('h1', 'SOLIDE', 120, 60, '#bfdbfe', 24), et('h2', 'LICHIDE', 312, 60, '#bbf7d0', 24), et('h3', 'GAZE', 504, 60, '#e9d5ff', 24),
  et('s1', 'piatra', 120, 130, '#f8fafc'), et('s2', 'cheia', 120, 190, '#f8fafc'), et('s3', 'nisipul', 120, 250, '#f8fafc'),
  et('l1', 'laptele', 312, 130, '#f8fafc'), et('l2', 'uleiul', 312, 190, '#f8fafc'), et('l3', 'mierea', 312, 250, '#f8fafc'),
  et('g1', 'aerul', 504, 130, '#f8fafc'), et('g2', 'vaporii de apă', 504, 190, '#f8fafc'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi sortăm tot ce ne înconjoară în trei mari grupe: solide, lichide și gaze. Le recunoaștem după formă și după volum.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că gheața e solidă și apa e lichidă. Dar care sunt gazele?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu solidele: o piatră, o riglă, un cub de gheață. Un solid are formă proprie: îl muți dintr-un loc în altul și forma lui rămâne aceeași. Are și volum propriu.', s: { obiecte: [...rand([['a1', '🪨', 'piatra'], ['a2', '📏', 'rigla'], ['a3', '🧊', 'gheața']], 130, { m: 80 }), et('def', 'SOLID: formă proprie, volum propriu', 312, 300, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Dacă pui o piatră într-un pahar sau într-o cutie, ea nu se întinde după vas. Un solid poate fi tăiat sau rupt, dar fiecare bucată își păstrează forma ei.' },
  { c: 'B', q: { text: 'Care dintre acestea este un corp solid?', var: ['un creion', 'laptele', 'aerul'], corect: 'un creion', bine: 'Bravo! Creionul are formă proprie: rămâne la fel oriunde îl pui.', rau: 'Creionul este solid: are formă proprie. Laptele e lichid, iar aerul e gaz.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lichidele sunt apa, laptele, uleiul, sucul. Un lichid curge și ia forma vasului în care îl turnăm: în pahar e ca paharul, în sticlă e ca sticla.', s: { obiecte: [...rand([['b1', '🥛', 'laptele'], ['b2', '🧃', 'sucul'], ['b3', '🫗', 'apa']], 130, { m: 80 }), et('def', 'LICHID: ia forma vasului, volum propriu', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Dar volumul lichidului rămâne același. Dacă torni un litru de apă dintr-o sticlă înaltă într-un castron lat, tot un litru este. Iar suprafața unui lichid liniștit stă mereu orizontală.', s: { obiecte: [{ k: 'st', e: '🍾', l: '1 l în sticlă', x: 180, y: 150, m: 110 }, { k: 'sg', w: '➜', x: 312, y: 150, m: 54, c: '#16a34a' }, { k: 'cs', e: '🥣', l: '1 l în castron', x: 444, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Torni suc dintr-o sticlă într-o cană. Ce se schimbă?', var: ['forma', 'volumul', 'amândouă'], corect: 'forma', bine: 'Corect! Sucul ia forma cănii, dar cantitatea lui, adică volumul, rămâne aceeași.', rau: 'Se schimbă doar forma: sucul ia forma cănii. Volumul rămâne același.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Gazele sunt cele mai greu de văzut. Aerul din jurul nostru este un amestec de gaze. Un gaz nu are nici formă proprie, nici volum propriu: se întinde și umple tot spațiul pe care îl găsește.', s: { obiecte: [...rand([['g1', '🎈', 'balonul'], ['g2', '💨', 'aerul']], 130, { m: 90 }), et('def', 'GAZ: nici formă, nici volum propriu', 312, 300, '#e9d5ff', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă aerul nu se vede, de unde știm că e acolo?' },
  { c: 'B', poza: 'arata', t: 'Facem un experiment! Răsturnăm un pahar gol, cu gura în jos, și îl apăsăm drept într-un castron cu apă. Apa nu poate urca până sus, pentru că paharul e plin cu aer.', s: { obiecte: [{ k: 'ph', e: '🥛', l: 'paharul gol, răsturnat', x: 312, y: 110, m: 100 }, { k: 'ap', w: '〰️〰️〰️ apă 〰️〰️〰️', x: 312, y: 250, m: 30, c: '#2563eb' }] } },
  { c: 'B', poza: 'arata', t: 'Încă un semn: când cineva deschide o sticlă de parfum într-un colț, mirosul ajunge repede în toată camera. Gazele se împrăștie peste tot. Și se pot strânge, ca aerul apăsat în pompa de bicicletă.', s: { obiecte: rand([['p1', '🌸', 'parfumul se împrăștie'], ['p2', '🚲', 'aerul se strânge în pompă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce umple un balon umflat?', var: ['un gaz', 'un lichid', 'un solid'], corect: 'un gaz', bine: 'Bravo! Balonul e plin cu aer, adică un gaz. Gazul ia forma balonului și îl umple tot.', rau: 'În balon este aer, iar aerul este un gaz. El umple tot balonul.' } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm în tabel. Mierea curge încet, dar curge și ia forma borcanului, deci e lichidă. Nisipul pare că se scurge, dar fiecare grăunte este un mic solid. Iar apa poate fi în toate trei grupele: gheață, apă lichidă și vapori, care nu se văd.', s: { obiecte: SORTARE } },
  { c: 'B', q: { text: '🍯 În ce stare este mierea din borcan?', rostit: 'În ce stare este mierea din borcan?', var: ['lichidă', 'solidă', 'gazoasă'], corect: 'lichidă', bine: 'Corect! Mierea curge încet, dar ia forma vasului, deci este lichidă.', rau: 'Mierea curge și ia forma borcanului. Este un lichid, doar că unul care curge încet.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Solidul își ține forma, lichidul curge, iar gazul umple tot.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem cele trei stări de agregare.', s: { obiecte: [], card: { titlu: '⭐ Stările de agregare', randuri: ['Solid: formă proprie și volum propriu.', 'Lichid: ia forma vasului, volumul rămâne același.', 'Gaz: nici formă, nici volum propriu, umple tot spațiul.', 'Apa poate fi solidă, lichidă sau gaz.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Solidul are formă proprie. Lichidul ia forma vasului. Gazul umple tot spațiul.' });
  return [
    e('În ce stare este laptele?', null, 'lichidă', ['solidă', 'gazoasă']),
    e('Ce are formă proprie?', null, 'o piatră', ['apa', 'aerul']),
    e('Ce stare umple tot spațiul pe care îl găsește?', null, 'gazoasă', ['solidă', 'lichidă']),
    e('Turnăm apa dintr-un pahar într-o farfurie. Volumul apei:', null, 'rămâne același', ['crește', 'scade']),
    e('Aerul din minge este:', null, 'un gaz', ['un lichid', 'un solid']),
    e('🧊 Cubul de gheață este:', 'Cubul de gheață este', 'solid', ['lichid', 'gaz']),
  ];
}
