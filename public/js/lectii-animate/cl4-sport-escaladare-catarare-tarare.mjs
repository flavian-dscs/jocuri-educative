// Educație fizică, clasa a IV-a: Escaladarea prin apucare, sprijin și pășire și prin rulare pe partea din față a
// corpului; cățărarea și coborârea pe banca înclinată; scara fixă din două în două trepte, deplasarea laterală pe scara
// alăturată și coborârea; târârea pe bancă (tracțiuni alternative din culcat facial și dorsal, împingeri simultane și
// alternative) și târârea joasă pe o latură. Doar la sală, cu profesorul. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-escaladare-catarare-tarare', titlu: 'Escaladarea, cățărarea pe scara fixă și târârea', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-escaladare-catarare-tarare'] };
export const CAPITOLE = ['Pornim', 'Escaladarea', 'Cățărarea pe scara fixă', 'Târârea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const STIUT = rand([['s1', '🐱', 'ca pisoiul'], ['s2', '🦎', 'ca șopârla'], ['s3', '🪜', 'trei puncte de sprijin']], 140, { m: 80, cls: 'ingust' });
const SIGUR = [
  ...rand([['g1', '🟦', 'saltele'], ['g2', '🧑‍🏫', 'profesorul aproape'], ['g3', '🔩', 'aparat verificat']], 120, { m: 80, cls: 'ingust' }),
  et('g4', 'doar la ora de sport, niciodată acasă', 312, 290, '#fecdd3', 21),
];
const ESC = [
  et('e0', 'Escaladarea: trec peste obstacol', 312, 50, '#ffffff', 22),
  et('e1', '1. prin apucare, sprijin și pășire', 312, 130, '#fde68a', 22),
  et('e2', '2. prin rulare pe partea din față', 312, 200, '#fde68a', 22),
  et('e3', 'partea din față = pieptul și burta', 312, 290, '#bfdbfe', 20),
];
const SCARA = [
  { k: 'scara', e: '🪜', m: 150, x: 170, y: 190 },
  et('c1', 'urc din două în două trepte', 440, 90, '#fef9c3', 20),
  et('c2', 'mut un singur membru odată', 440, 160, '#fef9c3', 20),
  et('c3', 'lateral, pe scara alăturată', 440, 230, '#fef9c3', 20),
  et('c4', 'cobor cu fața spre scară', 440, 300, '#fef9c3', 20),
];
const BANCA = [
  { k: 'b', e: '📐', l: 'banca înclinată, prinsă de scară', m: 100, x: 312, y: 110 },
  et('b1', 'urc pe palme și tălpi, țin marginile', 312, 250, '#bbf7d0', 21),
  et('b2', 'cobor înapoi, picioarele spre jos', 312, 315, '#bbf7d0', 21),
];
const TARARE = coloanaCuv([
  ['t1', 'culcat facial: pe burtă'],
  ['t2', 'culcat dorsal: pe spate'],
  ['t3', 'alternativ: pe rând'],
  ['t4', 'simultan: deodată'],
  ['t5', 'pe o latură: pe o parte, jos'],
], 50, { m: 22, bg: '#e0f2fe' }, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut te-ai târât ca pisoiul și ca șopârla și ai urcat pe scara fixă cu trei puncte de sprijin. Azi mergem mai departe: noi feluri de escaladare, scara fixă din două în două trepte și târâri noi.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Regula de aur rămâne aceeași: escaladarea, cățărarea și târârea pe aparate se fac doar la ora de sport, pe aparate verificate, cu saltele și cu profesorul lângă noi. Niciodată singuri, acasă.', s: { obiecte: SIGUR } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol: o bancă, o ladă, o capră de gimnastică. Primul fel îl știi: prin apucare, sprijin și pășire. Apuci marginea obstacolului, te sprijini pe palme, pui un picior pe el și treci dincolo.', s: { obiecte: cu(ESC, 'e1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel e nou: escaladarea prin rulare pe partea din față a corpului. Te sprijini pe palme, te așezi cu pieptul și burta pe obstacol, de-a lungul lui, apoi te rostogolești încet peste el, ca un buștean, și cobori pe saltea.', s: { obiecte: cu(ESC, ['e2', 'e3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Partea din față a corpului? Care e aceea?' },
  { c: 'B', poza: 'arata', t: 'Pieptul și burta sunt partea din față a corpului, numită partea anterioară. Spatele este partea posterioară. La rulare, partea din față rămâne lipită de obstacol tot timpul.' },
  { c: 'B', q: { text: 'La escaladarea prin rulare, ce parte a corpului stă pe obstacol?', var: ['pieptul și burta', 'spatele', 'doar mâinile'], corect: 'pieptul și burta', bine: 'Corect! Rulăm pe partea din față a corpului, adică pe piept și pe burtă.', rau: 'La rulare pe partea din față, pieptul și burta stau pe obstacol, iar noi ne rostogolim încet peste el.' }, s: { obiecte: ESC } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe scara fixă, anul trecut urcai treaptă cu treaptă. Acum urci din două în două trepte: mâna sau piciorul sare peste o șipcă și se prinde de următoarea. Muți în continuare un singur membru odată, iar trei rămân pe scară.', s: { obiecte: cu(SCARA, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La înălțimea arătată de profesor, te deplasezi lateral pe scara alăturată: întâi mâna și piciorul din partea spre care mergi, apoi celelalte. Pași mici, fără grabă.', s: { obiecte: cu(SCARA, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cobori tot din două în două trepte, cu fața spre scară, privind șipca pe care pui piciorul. De sus nu sărim niciodată, nici măcar pe saltea.', s: { obiecte: cu(SCARA, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Urci pe scara fixă din două în două trepte. Câte membre muți odată?', var: ['unul', 'două', 'toate patru'], corect: 'unul', bine: 'Bravo! Muți unul singur, iar celelalte trei te țin pe scară.', rau: 'Chiar și din două în două trepte, mutăm un singur membru odată, ca trei să rămână pe scară.' }, s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Mai avem banca înclinată, cu un capăt prins de scara fixă. Urcăm pe palme și pe tălpi, ținând marginile băncii. Coborâm înapoi, cu picioarele spre jos, tot ținând marginile.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Ai ajuns sus pe scara fixă. Cum cobori?', var: ['cu fața spre scară', 'cu spatele spre scară', 'sărind pe saltea'], corect: 'cu fața spre scară', bine: 'Corect! Așa vezi unde pui mâinile și picioarele.', rau: 'Coborâm cu fața spre scară, din două în două trepte. De sus nu sărim niciodată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Târârea pe bancă. Din culcat facial, adică pe burtă, apuci marginile băncii și te tragi cu brațele, pe rând. Aceasta este tracțiunea alternativă. Din culcat dorsal, adică pe spate, te tragi cu mâinile prinse de bancă, deasupra capului.', s: { obiecte: cu(TARARE, ['t1', 't2', 't3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Picioarele ne ajută cu împingeri. Le facem simultan, adică amândouă deodată, sau alternativ, adică pe rând.', s: { obiecte: cu(TARARE, ['t3', 't4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și târârea joasă pe o latură cum se face?' },
  { c: 'B', poza: 'arata', t: 'Te culci pe o parte, de exemplu pe partea stângă. Te tragi cu antebrațul de jos și împingi cu piciorul de sus, îndoit. Așa treci pe sub obstacole foarte joase, cu capul jos.', s: { obiecte: cu(TARARE, 't5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să împingi alternativ cu picioarele?', var: ['pe rând', 'deodată', 'înapoi'], corect: 'pe rând', bine: 'Bravo! Alternativ înseamnă pe rând: un picior, apoi celălalt.', rau: 'Alternativ înseamnă pe rând. Deodată, cu amândouă, se spune simultan.' }, s: { obiecte: TARARE } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, în picioare, pe loc: brațele fac în aer tracțiunea alternativă, ca pe bancă. Întâi brațul drept trage, apoi cel stâng. Pe bancă, la sală, o faci cu profesorul.' },
  { c: 'B', q: { text: 'Stai culcat pe spate pe bancă. Cum se numește poziția?', var: ['culcat dorsal', 'culcat facial', 'pe o latură'], corect: 'culcat dorsal', bine: 'Corect! Dorsal vine de la spate. Pe burtă e culcat facial.', rau: 'Pe spate este culcat dorsal. Culcat facial înseamnă pe burtă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte noile mișcări și regula de aur.', s: { obiecte: [], card: { titlu: '⭐ Escaladare, cățărare, târâre', randuri: ['Doar la sală, cu saltele și cu profesorul lângă noi.', 'Escaladare: prin apucare, sprijin și pășire sau prin rulare pe piept.', 'Scara fixă: din două în două trepte, un singur membru odată.', 'Cobor cu fața spre scară și nu sar de sus.', 'Târâre: culcat facial sau dorsal, tracțiuni și împingeri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladarea și cățărarea se fac doar la sală, cu profesorul. Pe scară mutăm un singur membru odată și coborâm cu fața spre ea. Alternativ înseamnă pe rând, simultan înseamnă deodată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Trecerea peste o ladă de gimnastică se numește...', null, 'escaladare', ['târâre', 'cățărare'], 'Când trecem peste un obstacol, facem escaladare.'),
    e('Culcat facial înseamnă culcat...', null, 'pe burtă', ['pe spate', 'pe o parte'], 'Facial: cu fața în jos, pe burtă. Dorsal: pe spate.'),
    e('Împingerea cu ambele picioare deodată este...', null, 'simultană', ['alternativă', 'laterală'], 'Simultan înseamnă deodată, alternativ înseamnă pe rând.'),
    e('Pe scara fixă coborâm cu fața...', null, 'spre scară', ['spre sală', 'în sus'], 'Cu fața spre scară vedem unde punem mâinile și picioarele.'),
    e('Partea anterioară a corpului este...', null, 'pieptul și burta', ['spatele', 'tălpile'], 'Anterior înseamnă în față. Spatele este partea posterioară.'),
    e('Unde exersăm cățărarea pe scara fixă?', null, 'la sală, cu profesorul', ['acasă, pe dulap', 'singuri, în parc'], 'Cățărarea pe aparate se face doar la ora de sport, cu saltele și cu profesorul.'),
    e('Treci pe sub o sfoară foarte joasă, culcat pe o parte. Cum se numește mișcarea?', null, 'târâre joasă pe o latură', ['escaladare prin rulare', 'cățărare'], 'Pe o parte, cu antebrațul de jos și piciorul de sus, facem târârea joasă pe o latură.'),
  ];
}
