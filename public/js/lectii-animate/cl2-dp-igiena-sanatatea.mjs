// Dezvoltare personală, clasa a II-a: Igiena în orice situație (excursie, sport, animale, mâncare)
// și sănătatea noastră (alimentație, apă, mișcare, ce facem când suntem bolnavi). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-igiena-sanatatea', titlu: 'Igiena oriunde și sănătatea noastră', icon: '🧼', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-igiena-si-sanatatea'] };
export const CAPITOLE = ['Pornim', 'În orice situație', 'Mâncarea și apa', 'Când suntem bolnavi', 'Regula'];

const TRUSA = rand([['servetele', '🧻', 'șervețele'], ['gel', '🧴', 'gel pentru mâini'], ['periuta', '🪥', 'periuță'], ['apa', '💧', 'apa mea']], 150, { m: 80 });
const DES = [{ k: 'tdes', w: 'DES', m: 26, c: '#15803d', x: 160, y: 60 }, ...rand([['mar', '🍎'], ['brocoli', '🥦'], ['lapte', '🥛'], ['paine', '🍞']], 130, { m: 60 }).map((o, i) => ({ ...o, x: 70 + i * 60 }))];
const RAR = [{ k: 'trar', w: 'RAR', m: 26, c: '#b91c1c', x: 480, y: 60 }, { k: 'bomb', e: '🍬', x: 440, y: 130, m: 60 }, { k: 'chips', e: '🍟', x: 520, y: 130, m: 60 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știi deja să te speli pe mâini și pe dinți. Azi vedem cum păstrăm igiena oriunde am fi: în excursie, la sport, la masă.', s: { obiecte: [{ k: 'sapun', e: '🧼', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mâine mergem în excursie la munte! Ce iau la mine pentru igienă?', s: { obiecte: [{ k: 'munte', e: '🏔️', x: 312, y: 160, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O trusă mică: șervețele, gel pentru mâini, periuța și pasta de dinți și o sticlă cu apă doar a ta.', s: { obiecte: TRUSA } },
  { c: 'B', poza: 'arata', t: 'Când nu avem apă și săpun, folosim gelul pentru mâini. Dar cea mai bună alegere rămâne tot apa cu săpun.', s: { obiecte: cu(TRUSA, 'gel', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești în parc și nu ai apă. Cu ce îți cureți mâinile?', var: ['cu gel pentru mâini', 'cu frunze', 'nu le curăț'], corect: 'cu gel pentru mâini', bine: 'Corect! Gelul ne ajută când nu avem apă și săpun.', rau: 'Când nu avem apă, folosim gelul pentru mâini. Acasă le spălăm cu apă și săpun.' } },
  { c: 'B', poza: 'arata', t: 'După sport transpirăm. Acasă facem un duș și ne punem haine curate. La școală ne schimbăm măcar tricoul.', s: { obiecte: rand([['sport', '🏃'], ['s1', '→'], ['dus', '🚿'], ['s2', '→'], ['tricou', '👕']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ne spălăm pe mâini și după ce mângâiem un animal, chiar dacă e cățelul nostru, și după ce ne jucăm în nisip sau în pământ.', s: { obiecte: rand([['caine', '🐕'], ['nisip', '🏖️'], ['s1', '→'], ['maini', '🧼', 'mâini spălate']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ai mângâiat o pisică. Ce faci înainte de gustare?', var: ['mă spăl pe mâini', 'mănânc imediat', 'mă șterg pe haine'], corect: 'mă spăl pe mâini', bine: 'Bravo! Pe blana animalelor sunt microbi pe care nu-i vedem.', rau: 'După ce mângâiem un animal, ne spălăm pe mâini înainte să mâncăm.' }, s: { obiecte: [{ k: 'pisica', e: '🐈', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și mâncarea are nevoie de igienă. Fructele și legumele le spălăm înainte să le mâncăm. Iar ce a căzut pe jos nu mai mâncăm.', s: { obiecte: rand([['mar', '🍎'], ['morcov', '🥕'], ['s1', '→'], ['robinet', '🚰', 'le spălăm']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pentru sănătate contează și ce mâncăm. Fructele, legumele, lactatele și pâinea le alegem des. Dulciurile și cartofii prăjiți, doar din când în când.', s: { obiecte: [...DES, ...RAR] } },
  { c: 'B', poza: 'arata', t: 'Când ne e sete, bem apă, nu suc dulce. Și ne mișcăm în fiecare zi: alergăm, sărim coarda, mergem cu bicicleta.', s: { obiecte: rand([['apa', '💧', 'apă'], ['alerg', '🏃', 'alergăm'], ['bici', '🚲', 'bicicleta']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce alegi cel mai des la gustare?', var: ['un măr', 'chipsuri', 'bomboane'], corect: 'un măr', bine: 'Perfect! Fructele ne dau putere și ne țin sănătoși.', rau: 'Cel mai des alegem fructe, de exemplu un măr. Dulciurile, doar din când în când.' }, s: { obiecte: [] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Colegul meu tușește tare de ieri. Poate să vină la școală?' },
  { c: 'B', poza: 'arata', t: 'Când suntem bolnavi, rămânem acasă și ne odihnim, ca să nu-i îmbolnăvim și pe alții. Medicul ne spune ce tratament urmăm.', s: { obiecte: rand([['pat', '🛌', 'odihnă'], ['ceai', '🍵', 'lichide calde'], ['medic', '🩺', 'medicul']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Medicamentele le primim doar de la un adult, niciodată nu le luăm din dulap fără voie. Și nu bem din sticla altcuiva.', s: { obiecte: coloanaCuv([['r1', 'Medicamente doar de la un adult'], ['r2', 'Fiecare cu sticla lui de apă']], 160, {}, 80) } },
  { c: 'B', q: { text: 'Ai febră și tușești. Ce e bine să faci?', var: ['rămân acasă', 'merg la școală', 'iau pastile din dulap'], corect: 'rămân acasă', bine: 'Corect! Te odihnești, te faci bine și nu-i îmbolnăvești pe colegi.', rau: 'Când avem febră, rămânem acasă, iar un adult ne dă tratamentul de la medic.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci pun în rucsac gelul, șervețelele și o sticlă cu apă doar a mea!', s: { obiecte: TRUSA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: igiena ne însoțește peste tot, iar sănătatea o îngrijim în fiecare zi.', s: { obiecte: [], card: { titlu: '⭐ Igiena și sănătatea', randuri: ['Mâini curate oriunde: apă și săpun sau gel.', 'Fructe spălate, apă și mișcare zilnic.', 'Bolnavi? Rămânem acasă și ne odihnim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne spălăm pe mâini oriunde suntem, spălăm fructele, bem apă și ne mișcăm. Când suntem bolnavi, rămânem acasă.' });
  return [
    e('Ce faci după ora de sport?', null, 'îmi schimb tricoul', ['nu fac nimic', 'mă culc']),
    e('Ce facem cu fructele înainte să le mâncăm?', null, 'le spălăm', ['le aruncăm', 'le ascundem']),
    e('Un biscuit a căzut pe jos. Ce faci?', null, 'nu îl mai mănânc', ['îl mănânc repede', 'îl dau colegului']),
    e('Când îți e sete, cea mai bună alegere este...', null, 'apa', ['sucul acidulat', 'ceaiul foarte dulce']),
    e('🧴 La ce folosește gelul pentru mâini?', 'La ce folosește gelul pentru mâini?', 'curăță mâinile', ['spală vasele', 'lipește hârtia']),
    e('Cine îți dă medicamente?', null, 'un adult de încredere', ['un coleg', 'iau din dulap']),
  ];
}
