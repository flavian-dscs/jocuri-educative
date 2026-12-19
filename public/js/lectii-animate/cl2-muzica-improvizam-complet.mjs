// Muzică și mișcare, clasa a II-a (varianta Completă): Improvizăm ritmuri și mici melodii, pe larg: a improviza (pe loc)
// și a compune (inventăm și scriem), ritmul de patru timpi cu ta, ti-ti și pauză, regulile improvizației, final care
// sună încheiat; întrebare și răspuns ritmic, rondoul clasei; capcanele (ne oprim, ne grăbim, copiem exact); melodia pe
// trei sunete care urcă, coboară sau stă pe loc, cântecelul original „Mița urcă-n pod”, scrierea cu jetoane și săgeți. Profesor: Noti.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-improvizam-complet', baza: 'cl2-muzica-improvizam', titlu: 'Improvizăm ca un compozitor', icon: '🎼', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-improvizam'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, z: { w: 'Z', bg: '#e9d5ff', l: 'pauză' }, gol: { w: '?', bg: '#f1f5f9', l: '' } };
const sir = (tipuri, y = 190, pref = 'j', m = 30) => tipuri.map((t, i) => ({ k: `${pref}${i}`, ...JET[t], box: true, m, x: Math.round((624 * (i + 1)) / (tipuri.length + 1)), y }));
const PALETA = sir(['ta', 'ti', 'z'], 330, 'p', 22);
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });
const TREPTE = [
  { k: 'jos', w: 'jos', box: true, bg: '#bfdbfe', m: 26, x: 170, y: 300 },
  { k: 'mij', w: 'mijloc', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 210 },
  { k: 'sus', w: 'sus', box: true, bg: '#fde68a', m: 26, x: 454, y: 120 },
];
// Melodia pe trei sunete: fiecare sunet e o notiță 🎵 pusă la înălțimea lui, deasupra jetonului pe care se cântă.
const NIV = { jos: 250, mij: 185, sus: 120 };
const XJ = [125, 250, 374, 499];
function melodie(pref, ritm, sunete) {
  const note = [];
  sunete.forEach((gr, i) => gr.forEach(([niv, silaba], j) => {
    const dx = gr.length === 2 ? (j ? 26 : -26) : 0;
    note.push({ k: `${pref}n${i}${j}`, e: '🎵', l: silaba, m: 30, x: XJ[i] + dx, y: NIV[niv] });
  }));
  return [
    { k: 'ls', w: 'sus', m: 16, c: '#fde68a', x: 34, y: NIV.sus }, { k: 'lm', w: 'mijloc', m: 16, c: '#bbf7d0', x: 34, y: NIV.mij }, { k: 'lj', w: 'jos', m: 16, c: '#bfdbfe', x: 34, y: NIV.jos },
    ...note,
    ...ritm.map((t, i) => ({ k: `${pref}j${i}`, ...JET[t], box: true, m: 20, x: XJ[i], y: 345 })),
  ];
}
const RAND1 = melodie('a', ['ti', 'ti', 'ta', 'z'], [[['jos', 'Mi'], ['jos', 'ța']], [['mij', 'ur'], ['mij', 'că-n']], [['sus', 'pod!']], []]);
const RAND2 = melodie('a', ['ti', 'ti', 'ta', 'z'], [[['sus', 'Și'], ['sus', 'co']], [['mij', 'boa'], ['mij', 'ră']], [['jos', 'iar!']], []]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ești compozitor pe larg: inventăm ritmuri și mici melodii, le cântăm pe loc și le scriem cu jetoane, ca să nu le uităm.', s: { obiecte: [{ k: 'note', e: '🎼', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'E vreo diferență între a improviza și a compune?' },
  { c: 'B', poza: 'arata', t: 'Da! A improviza înseamnă a inventa pe loc, chiar în timp ce cânți. A compune înseamnă a inventa și a scrie, ca muzica să poată fi cântată și mâine, și de alții. Cine compune se numește compozitor.', s: { obiecte: [cart('c1', 'improvizăm: inventăm pe loc', 312, 130, '#fde68a', 26), cart('c2', 'compunem: inventăm și scriem', 312, 240, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'Inventezi un ritm chiar acum, în timp ce bați din palme. Ce faci?', var: ['improvizez', 'copiez', 'ascult'], corect: 'improvizez', bine: 'Corect! Inventezi pe loc, deci improvizezi. Dacă îl și scrii, l-ai compus.', rau: 'Când inventezi pe loc, chiar în timp ce cânți, improvizezi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru un ritm avem patru locuri, pentru patru timpi. În fiecare loc punem un jeton: ta, ti-ti sau pauză. Fiecare jeton ține exact un timp.', s: { obiecte: [...sir(['gol', 'gol', 'gol', 'gol']), ...PALETA] } },
  { c: 'B', poza: 'arata', t: 'Câte ritmuri putem inventa? Foarte multe! Numai cu ta și ti-ti, pe patru locuri, ies șaisprezece ritmuri diferite. Cu pauza, și mai multe.', s: { obiecte: coloanaCuv([['r1', 'ta, ta, ta, ta'], ['r2', 'ti-ti, ta, ti-ti, ta'], ['r3', 'ta, ti-ti, ti-ti, ta'], ['r4', '… și multe altele!']], 80, { m: 24 }, 75) } },
  { c: 'B', poza: 'arata', t: 'Improvizația are câteva reguli. Păstrăm timpii egali, umplem exact patru timpi și ne oprim la timp, ca să poată intra următorul.', s: { obiecte: coloanaCuv([['g1', 'timpii rămân egali'], ['g2', 'exact 4 timpi'], ['g3', 'ne oprim la timp']], 110, { m: 26, bg: '#bbf7d0' }, 80) } },
  { c: 'B', q: { text: 'Ti-ti, ta, ti-ti, ta, ta. Încape într-un ritm de patru timpi?', var: ['nu, are cinci timpi', 'da, încape'], corect: 'nu, are cinci timpi', bine: 'Corect! Sunt cinci jetoane, deci cinci timpi. Trebuie să scoatem unul.', rau: 'Numără jetoanele: sunt cinci, deci cinci timpi. Nu încape în patru.' }, s: { obiecte: sir(['ti', 'ta', 'ti', 'ta', 'ta']) } },
  { c: 'B', poza: 'arata', t: 'Un ritm care se termină cu ta sau cu pauză sună încheiat, ca un punct. Unul care se termină cu ti-ti pare că vrea să alerge mai departe.', s: { obiecte: [...sir(['ti', 'ti', 'ta', 'ta'], 110, 'a'), { k: 'f1', w: 'sună încheiat', m: 20, c: '#bbf7d0', x: 312, y: 170 }, ...sir(['ta', 'ta', 'ta', 'ti'], 260, 'b'), { k: 'f2', w: 'vrea să continue…', m: 20, c: '#fde68a', x: 312, y: 320 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Jocul întrebării și al răspunsului. Eu bat o întrebare de patru timpi: ti-ti, ti-ti, ta, ta. Tu inventezi pe loc un răspuns, tot de patru timpi.', s: { obiecte: [{ k: 'qi', w: 'întrebare:', m: 20, c: '#fde68a', x: 312, y: 50 }, ...sir(['ti', 'ti', 'ta', 'ta'], 110, 'a'), { k: 'qr', w: 'răspuns:', m: 20, c: '#bbf7d0', x: 312, y: 200 }, ...sir(['gol', 'gol', 'gol', 'gol'], 260, 'b')] } },
  { c: 'C', poza: 'gandeste', t: 'Răspunsul meu: ta, ti-ti, ta, ti-ti, ta!', s: { obiecte: [{ k: 'qi', w: 'întrebare:', m: 20, c: '#fde68a', x: 312, y: 50 }, ...sir(['ti', 'ti', 'ta', 'ta'], 110, 'a'), { k: 'qr', w: 'răspuns:', m: 20, c: '#bbf7d0', x: 312, y: 200 }, ...sir(['ta', 'ti', 'ta', 'ti', 'ta'], 260, 'b')] } },
  { c: 'B', poza: 'arata', t: 'Ideea e frumoasă, dar ai pus cinci jetoane, deci cinci timpi. Scoate un ti-ti: ta, ti-ti, ta, ta. Acum încape și se termină liniștit, pe ta.', s: { obiecte: [{ k: 'qi', w: 'întrebare:', m: 20, c: '#fde68a', x: 312, y: 50 }, ...sir(['ti', 'ti', 'ta', 'ta'], 110, 'a'), { k: 'qr', w: 'răspuns:', m: 20, c: '#bbf7d0', x: 312, y: 200 }, ...sir(['ta', 'ti', 'ta', 'ta'], 260, 'b').map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', q: { text: 'Întrebarea are patru timpi. Câți timpi are răspunsul?', var: ['patru', 'opt', 'oricâți'], corect: 'patru', bine: 'Corect! Răspunsul are tot patru timpi, ca să se potrivească cu întrebarea.', rau: 'Răspunsul are tot patru timpi. Așa se potrivește cu întrebarea, iar jocul merge mai departe la timp.' } },
  { c: 'B', poza: 'arata', t: 'Acum rondoul clasei. Toți bat ritmul comun. Apoi un copil improvizează patru timpi. Iar toți ritmul comun, apoi alt copil, și tot așa.', s: { obiecte: coloanaCuv([['r1', 'Toți: ritmul comun'], ['r2', 'Un copil: improvizează'], ['r3', 'Toți: ritmul comun'], ['r4', 'Alt copil: improvizează']], 80, { m: 24 }, 75).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bfdbfe' })) } },
  { c: 'B', q: { text: 'În rondo, ce se schimbă de fiecare dată?', var: ['improvizația', 'ritmul comun'], corect: 'improvizația', bine: 'Corect! Ritmul comun revine mereu la fel, ca un refren. Improvizația e mereu alta.', rau: 'Ritmul comun se repetă la fel de fiecare dată. Se schimbă doar improvizația copilului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne oprim din emoție, la jumătate. Dacă ți se termină ideile, bate ta, ta până la al patrulea timp. Clasa intră la timp oricum.', s: { obiecte: [...sir(['ti', 'ti', 'gol', 'gol']), { k: 'f1', w: 'nu mai am idei? ta, ta!', m: 22, c: '#fde68a', x: 312, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'Gata, ritmul e complet: ti-ti, ti-ti, ta, ta. A doua capcană: ne grăbim sau încetinim. Improvizația e liberă, dar timpii rămân egali. Altfel, ceilalți nu mai știu când să intre.', s: { obiecte: [...sir(['ti', 'ti', 'ta', 'ta']), { k: 'f1', w: 'timpi egali, ca un ceas ⏰', m: 22, c: '#fde68a', x: 312, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: copiem exact ritmul colegului. Poți porni de la ideea lui, dar schimbă măcar un jeton. Așa ritmul devine al tău.', s: { obiecte: [{ k: 'qi', w: 'colegul:', m: 20, c: '#fde68a', x: 312, y: 50 }, ...sir(['ta', 'ta', 'ti', 'ta'], 110, 'a'), { k: 'qr', w: 'eu, cu o schimbare:', m: 20, c: '#bbf7d0', x: 312, y: 200 }, ...sir(['ta', 'ta', 'ti', 'z'], 260, 'b').map((o, i) => (i === 3 ? { ...o, lumina: true } : o))] } },
  { c: 'B', q: { text: 'Colegul a bătut: ta, ti-ti, ta, ta. Care e o idee nouă, pornită de la el?', var: ['ta, ti-ti, pauză, ta', 'ta, ti-ti, ta, ta'], corect: 'ta, ti-ti, pauză, ta', bine: 'Bravo! Ai păstrat ideea și ai schimbat un jeton. E ritmul tău.', rau: 'Ta, ti-ti, ta, ta e exact ritmul colegului. Schimbă măcar un jeton, de exemplu un ta în pauză.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum melodia. Folosim trei sunete, ca trei trepte ale unei scări: jos, mijloc și sus. Melodia poate urca, poate coborî sau poate sta pe loc, când repetăm același sunet.', s: { obiecte: [{ k: 'scara', e: '🪜', m: 60, x: 312, y: 60 }, ...TREPTE] } },
  { c: 'B', poza: 'arata', t: 'Am compus un cântecel. Primul rând: Mi-ța ur-că-n pod! Ritmul e ti-ti, ti-ti, ta, pauză. Melodia urcă: pornește jos și ajunge sus, la pod.', s: { obiecte: [{ k: 'pis', e: '🐱', m: 50, x: 580, y: 60 }, ...RAND1] } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: Și co-boa-ră iar! Același ritm, dar melodia coboară, de sus până jos. Când melodia se oprește jos, la sfârșit, sună încheiată, ca un punct.', s: { obiecte: [{ k: 'pis', e: '🐱', m: 50, x: 580, y: 290 }, ...RAND2] } },
  { c: 'B', q: { text: 'Pe versul „Și coboară iar”, melodia...', rostit: 'Pe versul: și coboară iar, melodia urcă, coboară sau stă pe loc?', var: ['coboară', 'urcă', 'stă pe loc'], corect: 'coboară', bine: 'Bravo! Pornește sus și ajunge jos, odată cu pisica.', rau: 'Pe versul și coboară iar, melodia pornește sus și ajunge jos: coboară.' } },
  { c: 'B', poza: 'arata', t: 'Ca să nu uităm cântecelul, îl scriem: jetoane pentru ritm și săgeți pentru melodie. Așa nu l-am improvizat doar, ci l-am compus.', s: { obiecte: [{ k: 'r1', w: 'Mița urcă-n pod! ⬆️', m: 24, c: '#fde68a', x: 312, y: 50 }, ...sir(['ti', 'ti', 'ta', 'z'], 120, 'a', 24), { k: 'r2', w: 'Și coboară iar! ⬇️', m: 24, c: '#fde68a', x: 312, y: 210 }, ...sir(['ti', 'ti', 'ta', 'z'], 280, 'b', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am compus pentru cățelul meu: Ham, ham, hai la joa-că! Am urcat vocea la joa-că.', s: { obiecte: [{ k: 'cat', e: '🐶', m: 70, x: 312, y: 80 }, ...sir(['ta', 'ta', 'ti', 'ti'], 230, 'a')].map((o, i) => (i ? { ...o, l: ['Ham,', 'ham,', 'hai la', 'joa-că! ⬆️'][i - 1] } : o)) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ta, ta, ti-ti, ti-ti: exact patru timpi. Ai ales {singur} unde urcă melodia. Asta face un compozitor!' },
  { c: 'B', q: { text: 'Ham, ham, hai la joacă! Câți timpi are?', var: ['patru', 'șase', 'cinci'], corect: 'patru', bine: 'Corect! Șase sunete, dar patru timpi: ta, ta, ti-ti, ti-ti.', rau: 'Numărăm jetoanele, nu silabele: ta, ta, ti-ti, ti-ti. Sunt patru timpi, chiar dacă se aud șase sunete.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum improvizăm și cum compunem.', s: { obiecte: [], card: { titlu: '⭐ Improvizăm și compunem', randuri: ['Improvizăm: inventăm pe loc', 'Compunem: inventăm și scriem cu jetoane', 'Ritmul nostru are exact 4 timpi egali', 'Melodia urcă, coboară sau stă pe loc', 'Oprită jos, melodia sună încheiată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'A improviza înseamnă a inventa pe loc. Un ritm de patru timpi are patru jetoane: ta, ti-ti sau pauză. Melodia urcă, coboară sau stă pe loc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Inventezi un ritm pe loc, în timp ce cânți. Asta înseamnă...', null, 'a improviza', ['a copia', 'a asculta']),
    b('Cine inventează muzica și o scrie?', null, 'compozitorul', ['spectatorul', 'vânzătorul']),
    b('Câte jetoane are un ritm de patru timpi?', null, 'patru', ['opt', 'două'], 'Fiecare jeton ține un timp.'),
    // mediu
    e('În rondo, ce revine mereu la fel?', null, 'ritmul comun', ['improvizația', 'pauza lungă'], 'Ritmul comun revine ca un refren, între improvizații.'),
    e('Ta, ti-ti, ta. Câte jetoane mai încap într-un ritm de patru timpi?', null, 'unul', ['două', 'niciunul']),
    e('Melodia pornește sus și ajunge jos. Ea...', null, 'coboară', ['urcă', 'stă pe loc']),
    // de gândire
    e('Care ritm sună încheiat, ca un punct?', null, 'ti-ti, ti-ti, ta, ta', ['ta, ta, ta, ti-ti'], 'Un ritm care se oprește pe un sunet lung sună încheiat.'),
    e('Colegul a bătut: ta, ti-ti, ta, ta. Care răspuns e nou și încape?', null, 'ta, ti-ti, pauză, ta', ['ta, ti-ti, ta, ta', 'ta, ti-ti, ta, ta, ta'], 'Un răspuns bun are patru timpi și nu e o copie exactă.'),
  ];
}
