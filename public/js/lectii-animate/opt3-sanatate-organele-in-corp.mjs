// Educație pentru sănătate (opțional), clasa a III-a: Organele lucrează împreună (rolul organelor în corp; organismul – un tot unitar). Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-organele-in-corp', titlu: 'Organele lucrează împreună: organismul, un tot unitar', icon: '🫀', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-organele-in-corp'] };
export const CAPITOLE = ['Pornim', 'Organele și rolul lor', 'Lucrează împreună', 'Un tot unitar', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ORGANE = rand([['cr', '🧠', 'creierul'], ['in', '🫀', 'inima'], ['pl', '🫁', 'plămânii'], ['st', '🍽️', 'stomacul'], ['os', '🦴', 'oasele']], 150, { m: 80 });
const ECHIPA = [
  et('e1', '🧠 creierul: „Aleargă!”', 312, 50, '#bfdbfe'),
  et('e2', '🦵 mușchii lucrează', 312, 115, '#fde68a'),
  et('e3', '🫁 respirăm mai repede', 312, 180, '#bbf7d0'),
  et('e4', '🫀 inima bate mai repede', 312, 245, '#fecdd3'),
  et('e5', '💦 pielea transpiră', 312, 310, '#e0f2fe'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi descoperim organele din corpul tău și aflăm cum lucrează ele împreună, ca o echipă.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că am inimă și plămâni. Dar ce altceva mai e în corpul meu?' },
  { c: 'B', poza: 'arata', t: 'În corp avem multe organe. Fiecare organ are treaba lui. Hai să le cunoaștem pe rând.', s: { obiecte: ORGANE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Creierul stă în cap, apărat de oasele craniului. El conduce tot corpul. Cu el gândim, învățăm, ne amintim și dăm comenzi mușchilor.', s: { obiecte: [...cu(ORGANE, 'cr', { lumina: true }), et('t1', 'gândim, învățăm, comandăm', 312, 290, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Inima este un mușchi cam cât pumnul tău. Ea pompează sângele, fără oprire, zi și noapte. Sângele duce hrană și aer în tot corpul.', s: { obiecte: [...cu(ORGANE, 'in', { lumina: true }), et('t2', 'pompează sângele', 312, 290, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'Plămânii sunt în piept. Când inspirăm, ei se umplu cu aer. Corpul ia din aer oxigenul de care are nevoie. Când expirăm, dăm afară aerul folosit.', s: { obiecte: [...cu(ORGANE, 'pl', { lumina: true }), et('t3', 'respirăm', 312, 290, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce organ pompează sângele în tot corpul?', var: ['inima', 'plămânii', 'stomacul'], corect: 'inima', bine: 'Corect! Inima este o pompă care lucrează fără oprire.', rau: 'Plămânii ne ajută să respirăm, iar stomacul digeră hrana. Inima pompează sângele.' }, s: { obiecte: ORGANE } },
  { c: 'B', poza: 'arata', t: 'Stomacul și intestinele digeră hrana. Adică o transformă în părți foarte mici, pe care sângele le poate duce prin tot corpul.', s: { obiecte: [...cu(ORGANE, 'st', { lumina: true }), et('t4', 'digerăm hrana', 312, 290, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Oasele ne țin drepți și apără organele, iar mușchii ne mișcă. Rinichii curăță sângele de ce nu mai trebuie corpului. Pielea ne învelește și ne apără.', s: { obiecte: [...cu(ORGANE, 'os', { lumina: true }), et('t5', 'oase, mușchi, rinichi, piele', 312, 290, '#e9d5ff')] } },
  { c: 'B', q: { text: 'Cu ce organ gândim și învățăm?', var: ['cu creierul', 'cu rinichii', 'cu stomacul'], corect: 'cu creierul', bine: 'Bravo! Creierul conduce tot corpul și ne ajută să învățăm.', rau: 'Rinichii curăță sângele, iar stomacul digeră hrana. Gândim și învățăm cu creierul.' }, s: { obiecte: ORGANE } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și organele lucrează fiecare de unul singur?' },
  { c: 'B', poza: 'arata', t: 'Nu! Organele lucrează împreună, ca jucătorii unei echipe. Hai să vedem ce se întâmplă în corpul tău când alergi.', s: { obiecte: [{ k: 'fuga', e: '🏃', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Creierul dă comanda: aleargă! Mușchii picioarelor încep să lucreze. Ca să lucreze, au nevoie de mai mult aer și de mai multă hrană.', s: { obiecte: cu(ECHIPA, ['e1', 'e2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atunci respiri mai repede, iar plămânii iau mai mult aer. Inima bate mai repede și duce aerul și hrana la mușchi. Pielea transpiră, ca să nu ne încălzim prea tare.', s: { obiecte: cu(ECHIPA, ['e3', 'e4', 'e5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când alergi, de ce bate inima mai repede?', var: ['ca să ducă mai mult aer și hrană la mușchi', 'pentru că s-a speriat', 'ca să se odihnească'], corect: 'ca să ducă mai mult aer și hrană la mușchi', bine: 'Perfect! Mușchii lucrează mai mult, iar inima îi ajută.', rau: 'Mușchii care aleargă au nevoie de mai mult aer și hrană. Inima bate mai repede ca să li le ducă.' }, s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă la masă. Dinții mestecă, stomacul și intestinele digeră, sângele duce hrana în tot corpul, iar creierul ne spune când suntem sătui.', s: { obiecte: rand([['d', '🦷', 'mestecăm'], ['s', '🍽️', 'digerăm'], ['h', '🫀', 'ducem hrana'], ['c', '🧠', 'sunt sătul']], 150, { m: 80 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'De aceea spunem că organismul este un tot unitar. Asta înseamnă că toate părțile lui formează un întreg și au nevoie unele de altele.', s: { obiecte: [{ k: 'p', e: '🧩', x: 312, y: 140, m: 130 }, et('tu', 'organismul = un tot unitar', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Când un organ nu se simte bine, simte tot corpul. Când ai nasul înfundat, respiri greu, dormi mai prost, iar a doua zi ești obosit la școală.', s: { obiecte: rand([['n', '🤧', 'nas înfundat'], ['d', '😴', 'somn prost'], ['o', '🥱', 'oboseală']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă că organismul este un tot unitar?', var: ['organele lucrează împreună', 'fiecare organ lucrează singur', 'avem un singur organ'], corect: 'organele lucrează împreună', bine: 'Bravo! Organele au nevoie unele de altele, ca o echipă.', rau: 'Organele nu lucrează singure. Ele formează un întreg și se ajută între ele.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: pune palma pe piept și simte bătăile inimii. Apoi mergi repede prin cameră un minut sau sari ușor pe loc. Pune iar palma pe piept. Ce observi?', s: { obiecte: rand([['m', '✋', 'palma pe piept'], ['s', '🤸', 'mișcare ușoară'], ['m2', '✋', 'iar palma']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Inima mea bate mai repede și respir mai repede! Inima și plămânii lucrează împreună.' },
  { c: 'B', poza: 'arata', t: 'Ca toate organele să lucreze bine, le ajutăm: mâncăm variat, bem apă, ne mișcăm și dormim destul. Când ceva ne doare, spunem unui adult, iar el ne duce la medic.', s: { obiecte: rand([['h', '🥗', 'hrană variată'], ['a', '💧', 'apă'], ['m', '⚽', 'mișcare'], ['s', '😴', 'somn']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce ajută toate organele corpului?', var: ['mișcarea, apa și somnul', 'statul mult la ecran', 'sărit peste mese'], corect: 'mișcarea, apa și somnul', bine: 'Corect! Așa toată echipa din corpul tău e puternică.', rau: 'Ecranele multe și mesele sărite nu ajută corpul. Îl ajută mișcarea, apa, hrana variată și somnul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare organ are rolul lui, dar toate lucrează împreună.', s: { obiecte: [], card: { titlu: '⭐ Organismul, un tot unitar', randuri: ['🧠 creierul conduce, 🫀 inima pompează sângele', '🫁 plămânii respiră, 🍽️ stomacul digeră', 'Organele lucrează împreună, ca o echipă', 'Le ajutăm cu hrană, apă, mișcare și somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Fiecare organ are rolul lui, iar toate lucrează împreună: organismul este un tot unitar.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🧠 Creierul...', 'conduce tot corpul', ['digeră hrana', 'pompează sângele'], 'Creierul conduce corpul: cu el gândim și dăm comenzi mușchilor.'),
    e('🫀 Inima...', 'pompează sângele', ['respiră aerul', 'mestecă hrana'], 'Inima este un mușchi care pompează sângele în tot corpul.'),
    e('🫁 Plămânii ne ajută să...', 'respirăm', ['vedem', 'auzim'], 'Plămânii iau aerul când inspirăm.'),
    e('Stomacul și intestinele...', 'digeră hrana', ['ne țin drepți', 'curăță aerul'], 'Hrana este digerată în stomac și în intestine.'),
    e('🦴 Oasele...', 'ne susțin și apără organele', ['digeră hrana', 'ne fac să gândim']),
    e('Rinichii...', 'curăță sângele', ['ne mișcă', 'văd culorile'], 'Rinichii curăță sângele de ce nu mai trebuie corpului.'),
    e('Când alergi, respiri...', 'mai repede', ['mai încet', 'deloc']),
    e('Organismul este un tot unitar, adică...', 'organele lucrează împreună', ['avem un singur organ', 'organele nu se ajută']),
    e('Când nasul e înfundat...', 'se simte tot corpul', ['nu se simte nimic', 'doar nasul știe']),
    e('Ce ajută organele să lucreze bine?', 'somnul și mișcarea', ['ecranele toată ziua', 'dulciurile multe']),
  ];
}
