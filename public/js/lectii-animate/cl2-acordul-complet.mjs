// Comunicare în limba română, clasa a II-a (varianta Completă): vorbim corect, fără terminologie gramaticală –
// unul sau mai mulți (o masă – două mese, o stea – două stele, un ou – două ouă; cuvinte care nu se schimbă:
// un pui – doi pui, un ardei – doi ardei); un creion, dar două creioane; cuvântul care spune ce face se potrivește
// (este – sunt, vine – vin, are – au); cuvântul care spune cum este (vesel, veselă, veseli, vesele); ei sau ele
// (băiat și fată împreună: ei, veseli); capcane: doi lei, cuvintele dintre ele (florile din grădină sunt),
// cuvinte care se schimbă mult (soră – surori); aplicăm: reparăm un text. Text original. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-acordul-complet', baza: 'cl2-acordul', titlu: 'Vorbim corect: unul sau mai mulți, el sau ea', icon: '👫', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-acordul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// perechi pe două coloane: stânga „unul”, dreapta „mai mulți”
const perechi = (lista, titluri = ['unul', 'mai mulți']) => [
  { k: 'h1', w: titluri[0], m: 24, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: titluri[1], m: 24, c: GALBEN, x: 454, y: 50 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, m: 26, x: 170, y: 120 + i * 80 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 120 + i * 80 },
    { k: `b${i}`, w: b, box: true, bg: ALBASTRU, m: 26, x: 454, y: 120 + i * 80 },
  ]),
];
const desen = (k, e, y = 150) => [{ k, e, x: 312, y, m: 110 }];
// grupurile de copii: ei, ele și grupul amestecat
const GRUPURI = (amestec) => [
  { k: 'g1', e: '👦👦', x: 120, y: 130, m: 70 }, { k: 'g1w', w: 'ei', box: true, m: 30, x: 120, y: 260 },
  { k: 'g2', e: '👧👧', x: 312, y: 130, m: 70 }, { k: 'g2w', w: 'ele', box: true, bg: '#fbcfe8', m: 30, x: 312, y: 260 },
  { k: 'g3', e: '👦👧', x: 504, y: 130, m: 70 }, { k: 'g3w', w: amestec, box: true, bg: amestec === '?' ? GALBEN : VERDE, m: 30, x: 504, y: 260, lumina: amestec !== '?' },
];
// textul piticului, cu câte o greșeală pe fiecare rând
const TEXT = [
  { k: 'titlu', w: 'La lac', x: 312, y: 50, m: 26, c: GALBEN },
  ...coloanaCuv([
    ['t0', 'Doi rațe albe înoată pe lac.'],
    ['t1', 'Lângă ele, un pește mică sare din apă.'],
    ['t2', 'Copiii de pe mal râde de bucurie.'],
  ], 140, { m: 24, bg: ROSU }, 85),
];
const TEXT_BUN = cu(cu(cu(TEXT, 't0', { w: 'Două rațe albe înoată pe lac.', bg: VERDE }), 't1', { w: 'Lângă ele, un pește mic sare din apă.', bg: VERDE }), 't2', { w: 'Copiii de pe mal râd de bucurie.', bg: VERDE });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi vorbim din nou despre cum se potrivesc cuvintele între ele. Aflăm câteva trucuri, ca să vorbim corect de fiecare dată.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja: un copil, doi copii! Ce trucuri mai sunt?' },
  { c: 'B', poza: 'arata', t: 'Ascultă ce a spus un pitic dintr-o poveste: Doi pisici mică doarme pe covor. Ți se pare ceva ciudat?', s: { obiecte: [...desen('pis', '🐈🐈', 120), { k: 'fr', w: 'Doi pisici mică doarme pe covor.', box: true, bg: ROSU, m: 26, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Sună tare încurcat! Cuvintele nu se potrivesc între ele.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Corect spunem: Două pisici mici dorm pe covor. Fiecare cuvânt se potrivește acum cu celelalte. Azi învățăm cum facem asta.', s: { obiecte: [...desen('pis', '🐈🐈', 120), { k: 'fr', w: 'Două pisici mici dorm pe covor.', box: true, bg: VERDE, m: 26, x: 312, y: 290, lumina: true }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când sunt mai mulți, cuvântul își schimbă forma. Uneori se schimbă și o literă din mijloc: o masă, două mese. O seară, două seri. O stea, două stele.', s: { obiecte: perechi([['o masă', 'două mese'], ['o seară', 'două seri'], ['o stea', 'două stele']]) } },
  { c: 'B', poza: 'arata', t: 'Unele cuvinte nu se schimbă deloc! Un pui, doi pui. Un ardei, doi ardei. Un ochi, doi ochi. Ne dăm seama că sunt mai mulți după cuvântul din fața lor.', s: { obiecte: perechi([['un pui', 'doi pui'], ['un ardei', 'doi ardei'], ['un ochi', 'doi ochi']]) } },
  { c: 'B', q: { text: 'Un ou, două …?', rostit: 'Un ou. Cum spunem când sunt două?', var: ['ouă', 'ou', 'ouri'], corect: 'ouă', bine: 'Bravo! Un ou, două ouă. La sfârșit apare litera Ă.', rau: 'Spunem: un ou, două ouă. Ou este pentru unul singur.' }, s: { obiecte: desen('ou', '🥚🥚') } },
  { c: 'B', poza: 'arata', t: 'Iată un truc. Spunem un creion, dar două creioane. Un măr, dar două mere. Un scaun, dar două scaune. La aceste cuvinte spunem un la unul, dar două la mai mulți.', s: { obiecte: perechi([['un creion', 'două creioane'], ['un măr', 'două mere'], ['un scaun', 'două scaune']]) } },
  { c: 'B', poza: 'arata', t: 'Se potrivește și cuvântul care spune ce face cineva. Copilul este în clasă, copiii sunt în clasă. Bunicul vine, bunicii vin. Câinele are un os, câinii au oase.', s: { obiecte: perechi([['el este', 'ei sunt'], ['el vine', 'ei vin'], ['el are', 'ei au']]) } },
  { c: 'B', poza: 'arata', t: 'La fel se potrivește cuvântul care spune cum este cineva: un băiat vesel, doi băieți veseli. O fată veselă, două fete vesele.', s: { obiecte: perechi([['un băiat vesel', 'doi băieți veseli'], ['o fată veselă', 'două fete vesele']]) } },
  { c: 'B', q: { text: 'Două fete …', rostit: 'Ce cuvânt se potrivește după: două fete?', var: ['vesele', 'veselă', 'veseli'], corect: 'vesele', bine: 'Corect! Două fete vesele. Fetele sunt mai multe, deci și vesele arată mai multe.', rau: 'Spunem: o fată veselă, dar două fete vesele. Veseli se potrivește cu băieții.' }, s: { obiecte: desen('fete', '👧👧') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Despre mai mulți băieți spunem ei. Despre mai multe fete spunem ele. Dar ce spunem despre un băiat și o fată, împreună?', s: { obiecte: GRUPURI('?') } },
  { c: 'C', poza: 'gandeste', t: 'Ana și Dan... Spunem ele?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Când în grup este și un băiat, spunem ei. Ana și Dan sunt veseli. Ei se joacă împreună.', s: { obiecte: GRUPURI('ei') } },
  { c: 'B', q: { text: 'Mama și tata ___ la piață.', rostit: 'Ce cuvânt potrivim: mama și tata, la piață?', var: ['merg', 'merge'], corect: 'merg', bine: 'Bravo! Mama și tata sunt doi, deci merg. Unul merge, mai mulți merg.', rau: 'Mama și tata sunt două persoane. Spunem: Mama și tata merg la piață.' }, s: { obiecte: desen('piata', '👩👨🧺') } },
  { c: 'B', q: { text: 'Bunicul și bunica sunt foarte …', rostit: 'Ce cuvânt potrivim: bunicul și bunica sunt foarte?', var: ['harnici', 'harnice', 'harnic'], corect: 'harnici', bine: 'Corect! În grup este și bunicul, deci spunem harnici, ca la ei.', rau: 'Bunicul și bunica sunt doi, iar în grup este și bunicul. Spunem: Bunicul și bunica sunt harnici.' }, s: { obiecte: desen('bunici', '👴👵') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: băiat și fată, împreună, înseamnă ei!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană o întâlnim la magazin. Spunem un leu, doi lei, ca la un băiat, doi băieți. Deci: Pâinea costă doi lei, nu două lei!', s: { obiecte: [...desen('paine', '🍞', 100), { k: 'c1', w: 'doi lei', box: true, bg: VERDE, m: 30, x: 200, y: 270 }, { k: 'c2', w: 'două lei', box: true, bg: ROSU, m: 30, x: 424, y: 270, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele dintre ele ne pot încurca. Florile din grădina bunicii sunt frumoase. Cine sunt frumoase? Florile, nu grădina. Deci spunem sunt.', s: { obiecte: [...desen('flori', '🌷🌼🌸', 100), { k: 'c1', w: 'Florile din grădina bunicii sunt frumoase.', box: true, bg: VERDE, m: 24, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Pomii din livadă ___ înalți.', rostit: 'Ce cuvânt potrivim: pomii din livadă, înalți?', var: ['sunt', 'este'], corect: 'sunt', bine: 'Bravo! Cine sunt înalți? Pomii, adică mai mulți. Livada ne spune doar unde sunt.', rau: 'Ne întrebăm: cine sunt înalți? Pomii, mai mulți. Deci: Pomii din livadă sunt înalți.' }, s: { obiecte: desen('pomi', '🌳🌳🌳') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele care se schimbă mult. O mână, două mâini. Un frate, doi frați. O soră, două surori. Pe acestea le învățăm ascultând și vorbind des.', s: { obiecte: perechi([['o mână', 'două mâini'], ['un frate', 'doi frați'], ['o soră', 'două surori']]) } },
  { c: 'B', q: { text: 'O soră, două …?', rostit: 'O soră. Cum spunem când sunt două?', var: ['surori', 'sore', 'sori'], corect: 'surori', bine: 'Corect! O soră, două surori. Cuvântul se schimbă mult, de aceea îl ținem minte.', rau: 'Spunem: o soră, două surori. Este un cuvânt care se schimbă mult.' }, s: { obiecte: desen('surori', '👧👧') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum reparăm un text scris de pitic. În fiecare rând, un cuvânt nu se potrivește. Le căutăm împreună.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Doi rațe albe înoată pe lac. Cum este corect?', rostit: null, var: ['două rațe', 'doi rațe'], corect: 'două rațe', bine: 'Bravo! O rață, două rațe. Despre rață spunem ea, deci folosim două.', rau: 'Spunem: o rață, două rațe. Despre rață spunem ea, deci folosim două.' }, s: { obiecte: cu(TEXT, 't0', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Lângă ele, un pește mică sare din apă. Cum este corect?', rostit: null, var: ['un pește mic', 'un pește mică'], corect: 'un pește mic', bine: 'Corect! Despre pește spunem el, deci spunem mic.', rau: 'Despre pește spunem el: un pește mic. Mică se potrivește cu ea, de exemplu o broască mică.' }, s: { obiecte: cu(TEXT, 't1', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Și ultimul rând: copiii sunt mai mulți, deci râd, nu râde. Iată textul reparat. Două rațe albe înoată pe lac. Lângă ele, un pește mic sare din apă. Copiii de pe mal râd de bucurie.', s: { obiecte: TEXT_BUN } },
  { c: 'C', poza: 'bucuros', t: 'Acum fiecare cuvânt se potrivește cu celelalte!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim corect.', s: { obiecte: [], card: { titlu: '⭐ Vorbim corect', randuri: ['Unul: un pom, o stea. Mai mulți: doi pomi, două stele.', 'Unele cuvinte nu se schimbă: un pui, doi pui.', 'Un creion, dar două creioane. Un leu, doi lei.', 'El este vesel, ea este veselă. Ei sunt veseli, ele sunt vesele.', 'Ana și Dan sunt veseli: băiat și fată împreună, spunem ei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultă cum sună: cuvintele trebuie să se potrivească între ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un pom, doi …?', 'Un pom. Cum spunem când sunt doi?', 'pomi', ['pom', 'pome']),
    b('O stea, două …?', 'O stea. Cum spunem când sunt două?', 'stele', ['stea', 'stei']),
    b('Care este corect?', null, 'Ea este veselă.', ['Ea este vesel.']),
    // mediu
    e('Un ardei, doi …?', 'Un ardei. Cum spunem când sunt doi?', 'ardei', ['ardeie', 'ardeiuri'], 'Unele cuvinte nu se schimbă: un pui, doi pui.'),
    e('Care este corect?', null, 'două creioane', ['doi creioane'], 'Spunem un creion, dar două creioane.'),
    e('Ana și Mihai sunt …', 'Ce cuvânt potrivim: Ana și Mihai sunt?', 'veseli', ['vesele', 'veselă'], 'Când în grup este și un băiat, vorbim ca despre ei.'),
    // de gândire
    e('Copiii din clasa noastră ___ o serbare.', 'Ce cuvânt potrivim: copiii din clasa noastră, o serbare?', 'pregătesc', ['pregătește'], 'Întreabă-te cine face: copiii, adică mai mulți.'),
    e('Care este corect?', null, 'Costă doi lei.', ['Costă două lei.'], 'Spunem un leu, doi lei, ca la un băiat, doi băieți.'),
  ];
}
