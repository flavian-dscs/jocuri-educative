// Educație fizică, clasa a II-a (varianta Completă): ce este gimnastica de înviorare și ce trezește în corp
// (mușchii, inima, plămânii, mintea); pregătirea (aer proaspăt, loc liber); ordinea de sus în jos; execuția în timpi
// (brațele în patru timpi); respirația potrivită cu mișcarea (brațele sus: inspir pe nas; brațele jos: expir pe gură),
// fără să ținem aerul; exersăm: construim complexul propriu, exercițiu cu exercițiu, și corectăm genuflexiunea;
// capcane (rotirea bruscă a capului, graba, șosetele pe parchet, săritul pe pat, durerea și amețeala); aplicăm:
// numărul de repetări (înmulțire) și diminețile unei săptămâni (numărare pe grupe de câte cinci). Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-inviorare-complet', baza: 'cl2-sport-inviorare', titlu: 'Gimnastica de înviorare: complexul meu', icon: '🌅', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['2-educatie-fizica-gimnastica-de-inviorare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const TREZESTE = rand([['t1', '💪', 'mușchii'], ['t2', '❤️', 'inima'], ['t3', '🫁', 'plămânii'], ['t4', '🧠', 'mintea']], 170, { m: 80 });
const PREGATIRE = rand([['geam', '🪟', 'aer proaspăt'], ['loc', '🙆', 'loc liber'], ['covor', '🟫', 'pe covor']], 170, { m: 90 });
const COMPLEX = coloanaCuv([['x1', 'Întinderea, ca pisica'], ['x2', 'Capul: aplecări ușoare'], ['x3', 'Brațele: cercuri mari'], ['x4', 'Trunchiul: aplecări laterale'], ['x5', 'Picioarele: genuflexiuni'], ['x6', 'Mers pe loc și respirație']], 45, { m: 22 }, 62);
const TIMPI = randCuv([['tp1', '1: lateral'], ['tp2', '2: sus'], ['tp3', '3: lateral'], ['tp4', '4: jos']], 170, { m: 26 });
const CAPCANE = coloanaCuv([['c1', '❌ rotim capul repede'], ['c2', '❌ lucrăm în grabă'], ['c3', '❌ în șosete, pe parchet'], ['c4', '❌ sărim pe pat'], ['c5', '❌ continuăm deși doare']], 60, { m: 22, bg: '#fee2e2' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Gimnastica de înviorare este un set scurt de exerciții pe care îl facem dimineața, după ce ne trezim. Azi îți construiești complexul tău, pas cu pas.', s: { obiecte: [{ k: 'd', e: '🌅', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să fac gimnastică imediat după ce mă trezesc?' },
  { c: 'B', poza: 'arata', t: 'După somn, mușchii sunt amorțiți și ne mișcăm greu. Înviorarea îi trezește. Inima bate puțin mai repede, plămânii respiră mai adânc, iar mintea se limpezește.', s: { obiecte: TREZESTE } },
  { c: 'B', q: { text: 'Când facem gimnastica de înviorare?', var: ['dimineața, după trezire', 'seara, înainte de somn', 'după prânz'], corect: 'dimineața, după trezire', bine: 'Corect! O facem dimineața, după ce ne trezim, înainte de micul dejun.', rau: 'Înviorarea, cum îi spune și numele, ne trezește. O facem dimineața, după trezire, înainte de micul dejun.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne pregătim. Deschidem fereastra pentru aer proaspăt. Întindem brațele lateral și ne rotim încet: dacă nu atingem nimic, avem loc. Lucrăm pe covor, departe de mobilă.', s: { obiecte: PREGATIRE } },
  { c: 'B', poza: 'arata', t: 'Un complex are o ordine: de sus în jos. Începem cu o întindere, apoi capul, brațele, trunchiul și picioarele. Încheiem cu mers pe loc și respirație. Așa nu uităm nicio parte a corpului.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Fiecare exercițiu se face în timpi. Un timp este o mișcare scurtă, pe care o numărăm. La brațe, în patru timpi: unu, brațele lateral; doi, brațele sus; trei, brațele lateral; patru, brațele jos.', s: { obiecte: TIMPI } },
  { c: 'B', q: { text: 'La brațe, timpul 2: unde sunt brațele?', rostit: 'La exercițiul pentru brațe, la timpul doi, unde sunt brațele?', var: ['sus', 'jos', 'la spate'], corect: 'sus', bine: 'Bravo! Unu, lateral; doi, sus; trei, lateral; patru, jos.', rau: 'La timpul doi brațele sunt sus. Unu, lateral; doi, sus; trei, lateral; patru, jos.' }, s: { obiecte: cu(TIMPI, 'tp2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Respirația merge împreună cu mișcarea. Când ridicăm brațele și pieptul se deschide, tragem aer pe nas. Când coborâm brațele, dăm aerul afară pe gură, încet.', s: { obiecte: [], creta: ['brațele sus: inspir pe nas', 'brațele jos: expir pe gură'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu îmi țin respirația când fac un exercițiu?' },
  { c: 'B', poza: 'bucuros', t: 'Exact, nu o ții! Respiri liniștit tot timpul. Și lucrezi încet, cu mișcări controlate, nu în grabă.' },
  { c: 'B', q: { text: 'Ridicăm brațele sus. Cum respirăm?', var: ['tragem aer pe nas', 'ținem aerul', 'suflăm tare'], corect: 'tragem aer pe nas', bine: 'Corect! Pieptul se deschide și aerul intră pe nas.', rau: 'Când brațele urcă, pieptul se deschide și tragem aer pe nas. Nu ținem aerul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum construim complexul tău. Pentru fiecare parte a corpului alegem un exercițiu ușor și îl repetăm de patru ori. Primul: ne ridicăm pe vârfuri și întindem brațele spre tavan, ca pisica după somn.', s: { obiecte: cu(COMPLEX, 'x1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru cap: aplecări ușoare înainte și înapoi, apoi spre un umăr și spre celălalt. Mișcăm capul încet, fără să-l rotim.', s: { obiecte: cu(COMPLEX, 'x2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pentru brațe aleg cercuri mari, înainte și înapoi!', s: { obiecte: cu(COMPLEX, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Pentru trunchi: mâinile pe șolduri, ne aplecăm spre stânga, revenim, apoi spre dreapta și revenim. Pentru picioare alegem genuflexiunile.', s: { obiecte: cu(COMPLEX, ['x4', 'x5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Încerc o genuflexiune: mă las jos repede și ridic călcâiele.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Coborâm încet, ca pe un scaun nevăzut. Călcâiele rămân pe podea, spatele e drept, iar genunchii merg în direcția vârfurilor.', s: { obiecte: cu(COMPLEX, 'x5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, mers pe loc cu genunchii sus, apoi trei respirații adânci: brațele sus, inspir; brațele jos, expir. Complexul tău e gata!', s: { obiecte: cu(COMPLEX, 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce ordine facem exercițiile complexului?', var: ['de sus în jos', 'de jos în sus', 'la întâmplare'], corect: 'de sus în jos', bine: 'Bravo! Capul, brațele, trunchiul, picioarele, apoi mers și respirație.', rau: 'Lucrăm de sus în jos: capul, brațele, trunchiul, picioarele. Încheiem cu mers și respirație.' }, s: { obiecte: COMPLEX } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: rotim capul repede, de jur împrejur. Gâtul e delicat, așa că facem doar aplecări ușoare. A doua: lucrăm în grabă, ca la o cursă. Înviorarea se face încet.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: facem exercițiile în șosete, pe parchet, și alunecăm. Lucrăm pe covor, desculți sau în încălțări care nu alunecă. A patra: sărim pe pat. Patul nu e loc de gimnastică.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și cea mai importantă: dacă ne doare ceva sau amețim, ne oprim imediat, ne așezăm și spunem unui adult. Înviorarea trebuie să ne facă bine, nu să ne doară.', s: { obiecte: cu(CAPCANE, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai amețit în timpul înviorării. Ce faci?', var: ['mă opresc imediat', 'continui mai repede', 'sar pe pat'], corect: 'mă opresc imediat', bine: 'Corect! Ne oprim, ne așezăm și spunem unui adult.', rau: 'Când amețim, ne oprim imediat, ne așezăm și spunem unui adult. Nu continuăm.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să socotim. Complexul tău are șase exerciții, iar pe fiecare îl faci de patru ori. Câte repetări faci în total?', s: { obiecte: [], creta: ['6 exerciții, fiecare de 4 ori', '6 × 4 = ?'], cretaY: 140 } },
  { c: 'B', q: { text: '6 × 4 = ?', rostit: 'Șase ori patru. Câte repetări faci în total?', var: [24, 10, 20], corect: 24, bine: 'Bravo! Șase ori patru fac douăzeci și patru. Toate durează doar câteva minute.', rau: 'Sunt șase exerciții, fiecare de patru ori. Adunăm patru de șase ori, adică șase ori patru: douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Și acum, o săptămână. Andrei pune o bifă în fiecare dimineață în care face complexul. Numără bifele lui pe grupe de câte cinci.', s: { obiecte: grupe('zi', '✅', 7, 170, 50), creta: [] } },
  { c: 'B', q: { text: 'În câte dimineți a făcut Andrei înviorarea?', var: [7, 5, 6], corect: 7, bine: 'Corect! O grupă de cinci și încă două: șapte dimineți, adică toată săptămâna.', rau: 'Avem o grupă de cinci bife și încă două. Cinci și cu două fac șapte dimineți.' } },
  { c: 'B', poza: 'bucuros', t: 'După înviorare ne spălăm pe față cu apă răcoroasă, bem un pahar cu apă și luăm micul dejun. Acum ziua poate începe!', s: { obiecte: rand([['apa', '🚿', 'apă pe față'], ['pahar', '🥛', 'un pahar cu apă'], ['dejun', '🥣', 'micul dejun']], 170, { m: 90 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum faci complexul tău de înviorare.', s: { obiecte: [], card: { titlu: '⭐ Complexul meu de înviorare', randuri: ['Dimineața: aer proaspăt și loc liber', 'De sus în jos: cap, brațe, trunchi, picioare', 'Încet, în timpi, de patru ori fiecare', 'Brațele sus: inspir. Brațele jos: expir', 'Dacă doare sau amețesc, mă opresc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dimineața aerisim camera și ne facem loc. Facem complexul încet, de sus în jos, în timpi, respirând liniștit. Dacă ne doare ceva sau amețim, ne oprim și spunem unui adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🌅 Gimnastica de înviorare o facem...', 'Când facem gimnastica de înviorare?', 'dimineața', ['la miezul nopții', 'la prânz']),
    b('Ca să vedem dacă avem loc, întindem lateral...', null, 'brațele', ['picioarele', 'gâtul'], 'Întindem brațele lateral și ne rotim încet. Dacă nu atingem nimic, avem loc.'),
    b('Exercițiile complexului le facem în ordinea...', null, 'de sus în jos', ['de jos în sus', 'la întâmplare']),
    // mediu
    e('La brațe, în patru timpi, la timpul 4 brațele sunt...', 'La exercițiul pentru brațe, în patru timpi, unde sunt brațele la timpul patru?', 'jos', ['sus', 'lateral'], 'Unu, lateral; doi, sus; trei, lateral; patru, jos.'),
    e('Când ridicăm brațele, tragem aer pe...', null, 'nas', ['ureche', 'nicăieri'], 'Brațele sus: inspirăm pe nas. Brațele jos: expirăm pe gură.'),
    e('Capul îl mișcăm...', null, 'încet, cu aplecări', ['rotit repede', 'cu sărituri'], 'Gâtul e delicat: facem doar aplecări ușoare, fără rotiri repezi.'),
    // de gândire
    e('Un complex are 5 exerciții, fiecare de 4 ori. Câte repetări sunt?', 'Un complex are cinci exerciții, fiecare de patru ori. Câte repetări sunt?', 20, [9, 25], 'Adunăm patru de cinci ori, adică cinci ori patru.'),
    e('Ai amețit în timpul înviorării. Ce faci?', null, 'mă opresc și anunț', ['continui', 'sar mai sus'], 'Când amețim, ne oprim, ne așezăm și spunem unui adult.'),
  ];
}
