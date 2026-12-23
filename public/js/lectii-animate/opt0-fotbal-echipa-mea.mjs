// Ora de fotbal (opțional), clasa pregătitoare: Echipa mea: formațiile de adunare și de lucru (linie, coloană, cerc) și
// păstrarea locului în ele; locul meu în echipă (portar, apărător, atacant); comunicarea cu colegii, cu vorbe („Pasă!”,
// „Liber!”, numele colegului) și fără vorbe (mâna ridicată, privirea, arătăm cu mâna); responsabilitățile în grupă
// (aducem și strângem mingile și jaloanele, căpitanul); ne jucăm în orice echipă. Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-echipa-mea', titlu: 'Echipa mea: locul meu și vorbim cu colegii', icon: '🤝', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-echipa-mea'] };
export const CAPITOLE = ['Pornim', 'Locul meu în formație', 'Locul meu în echipă', 'Vorbim cu colegii', 'Regula'];

const LINIE = [0, 1, 2, 3, 4].map((i) => ({ k: `l${i}`, e: '🧍', m: 50, x: 152 + i * 80, y: 170 }));
const COLOANA = [0, 1, 2, 3].map((i) => ({ k: `c${i}`, e: '🧍', m: 50, x: 312, y: 70 + i * 75 }));
const CERC = [0, 1, 2, 3, 4, 5].map((i) => ({ k: `o${i}`, e: '🧍', m: 46, x: Math.round(312 + 130 * Math.cos((i * Math.PI) / 3)), y: Math.round(190 + 110 * Math.sin((i * Math.PI) / 3)) }));
const POSTURI = rand([['port', '🧤', 'portarul: apără poarta'], ['ap', '🛡️', 'apărătorul: ajută la poartă'], ['at', '⚽', 'atacantul: caută golul']], 160, { m: 80 });
const SEMNE = randCuv([['v1', '🗣️ „Pasă!”'], ['v2', '🗣️ „Liber!”'], ['n1', '✋ mâna sus'], ['n2', '👀 îl privesc']], 160, { m: 20 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fotbalul se joacă în echipă. Azi aflăm care e locul tău.', s: { obiecte: rand([['a', '🧒'], ['b', '👧'], ['c', '🧒']], 160, { m: 90 }) } },

  // Locul meu în formație
  { cap: 1, c: 'B', poza: 'arata', t: 'La început ne adunăm. Stăm în linie, unul lângă altul, cu fața la profesor.', s: { obiecte: LINIE } },
  { c: 'B', poza: 'arata', t: 'În coloană stăm unul în spatele celuilalt. Așa așteptăm la ștafete.', s: { obiecte: COLOANA } },
  { c: 'B', poza: 'arata', t: 'Uneori facem un cerc. Toți ne vedem unii pe alții.', s: { obiecte: CERC } },
  { c: 'B', poza: 'arata', t: 'Fiecare are locul lui. Îl ținem minte și ne întoarcem mereu tot acolo.', s: { obiecte: cu(LINIE, 'l2', { lumina: true }) } },
  { c: 'B', q: { text: 'În coloană, cum stăm?', var: ['unul în spatele celuilalt', 'unul lângă altul', 'cum vrem'], corect: 'unul în spatele celuilalt', bine: 'Corect! Așa e coloana.', rau: 'În coloană stăm unul în spatele celuilalt.' }, s: { obiecte: COLOANA } },

  // Locul meu în echipă
  { cap: 2, c: 'B', poza: 'arata', t: 'În joc, fiecare are un rol. Portarul apără poarta.', s: { obiecte: cu(POSTURI, 'port', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apărătorii ajută la poarta noastră. Atacanții încearcă să marcheze.', s: { obiecte: cu(POSTURI, ['ap', 'at'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu alergăm toți după minge, grămadă. Ne ținem locul și ne ajutăm.' },
  { c: 'C', poza: 'gandeste', t: 'Dar eu vreau mereu să fiu atacant!' },
  { c: 'B', poza: 'bucuros', t: 'Fiecare rol e important. Profesorul ne schimbă rolurile, ca să le încercăm pe toate.' },
  { c: 'B', q: { text: 'Toți copiii aleargă grămadă după minge. E bine?', var: ['nu, fiecare își ține locul', 'da, așa e cel mai bine', 'da, și portarul'], corect: 'nu, fiecare își ține locul', bine: 'Bravo! Fiecare își ține locul în echipă.', rau: 'Nu alergăm grămadă. Fiecare își ține locul.' }, s: { obiecte: POSTURI } },

  // Vorbim cu colegii
  { cap: 3, c: 'B', poza: 'arata', t: 'Vorbim cu colegii. Strigăm „Pasă!” sau „Liber!”, sau numele colegului.', s: { obiecte: cu(SEMNE, ['v1', 'v2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vorbim și fără cuvinte: ridicăm mâna, ne privim, arătăm cu mâna unde vrem mingea.', s: { obiecte: cu(SEMNE, ['n1', 'n2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești liber și vrei mingea. Ce faci?', var: ['ridic mâna și strig „Liber!”', 'mă ascund', 'tac și mă uit în jos'], corect: 'ridic mâna și strig „Liber!”', bine: 'Corect! Așa te vede colegul.', rau: 'Ridicăm mâna și strigăm „Liber!”, ca să ne vadă colegul.' }, s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'În grupă avem și treburi: aducem mingile, punem jaloanele și le strângem la final. Căpitanul, ales pe rând, ajută echipa.', s: { obiecte: rand([['m', '⚽', 'mingile'], ['j', '🔺', 'jaloanele']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ne jucăm bucuroși în orice echipă, cu orice coleg. Azi suntem împreună, mâine poate în altă echipă.' },
  { c: 'B', q: { text: 'S-a terminat ora. Ce facem cu jaloanele?', var: ['le strângem împreună', 'le lăsăm pe teren', 'le ducem acasă'], corect: 'le strângem împreună', bine: 'Bravo! Fiecare ajută.', rau: 'La final strângem împreună mingile și jaloanele.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum suntem o echipă bună!', s: { obiecte: [], card: { titlu: '⭐ Echipa mea', randuri: ['Linie, coloană, cerc: îmi știu locul', 'Portar, apărător, atacant: toți contăm', 'Strig „Pasă!”, „Liber!”', 'Ridic mâna, îmi privesc colegul', 'Strângem împreună mingile și jaloanele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'În linie stăm unul lângă altul, în coloană unul în spatele celuilalt. Fiecare își ține locul. Vorbim cu colegii: „Pasă!”, „Liber!”, mâna sus.' });
  return [
    e('În linie stăm unul...', 'lângă altul', ['peste altul', 'sub altul']),
    e('🧤 Poarta o apără...', 'portarul', ['atacantul', 'mingea']),
    e('✋ Ca să cer mingea, ridic...', 'mâna', ['piciorul', 'jalonul']),
    e('🗣️ Strig „Liber!” când vreau...', 'mingea', ['apă', 'să plec']),
    e('La final, jaloanele le...', 'strângem', ['ascundem', 'rupem']),
    e('Locul meu în formație îl...', 'țin minte', ['uit mereu', 'schimb cu forța']),
  ];
}
