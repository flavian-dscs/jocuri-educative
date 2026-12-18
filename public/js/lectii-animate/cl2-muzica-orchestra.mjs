// Muzică și mișcare, clasa a II-a: Orchestra de jucării și jucăriile din materiale naturale (bețe, coji de nucă,
// pietricele, ghinde, frunze uscate); dirijorul și grupele orchestrei; siguranța: nimic în gură, nas sau ureche. Profesor: Noti.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-orchestra', titlu: 'Orchestra cu instrumente din natură', icon: '🌰', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-orchestra-jucarii'] };
export const CAPITOLE = ['Pornim', 'Din natură', 'Orchestra', 'În siguranță', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi facem o orchestră cu jucării muzicale și cu instrumente găsite în natură!', s: { obiecte: rand([['bete', '🪵'], ['nuca', '🌰'], ['piatra', '🪨'], ['frunze', '🍂']], 150, { m: 80 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Natura ne dă multe instrumente. Două bețe uscate și netede, lovite unul de altul, fac un ritm clar: toc, toc!', s: { obiecte: [{ k: 'bete', e: '🪵', l: 'bețe: toc, toc', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Două jumătăți de coajă de nucă, lovite între ele, țăcăne ca niște castanete mici. Două pietricele netede, lovite ușor, țăcăne ca un ceas.', s: { obiecte: rand([['nuca', '🌰', 'coji de nucă: țac'], ['piatra', '🪨', 'pietricele: tic']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ghindele sau pietricelele, puse într-o cutiuță bine închisă, foșnesc ca un maracas. Un mănunchi de frunze uscate, scuturat ușor, foșnește ca vântul.', s: { obiecte: rand([['cutie', '📦', 'cutiuță cu ghinde'], ['frunze', '🍂', 'frunze uscate']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Ce sunet fac două bețe uscate, lovite între ele?', var: ['un ritm clar', 'un foșnet lung', 'un fluierat'], corect: 'un ritm clar', bine: 'Corect! Toc, toc: bețele țin bine ritmul.', rau: 'Bețele lovite între ele fac un ritm clar: toc, toc.' } },
  { c: 'B', q: { text: 'Ce putem pune într-o cutiuță închisă, ca să foșnească?', var: ['ghinde', 'apă', 'nisip ud'], corect: 'ghinde', bine: 'Bravo! Ghindele foșnesc ca un maracas.', rau: 'Ghindele sau pietricelele dintr-o cutiuță închisă foșnesc ca un maracas.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O orchestră are un dirijor. El ne arată cu mâinile când începem, când cântăm mai tare sau mai încet și când ne oprim.', s: { obiecte: [{ k: 'dirijor', e: '🧑‍🏫', l: 'dirijorul', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ne împărțim pe grupe. Bețele țin bătaia egală. Cojile de nucă bat ritmul cuvintelor. Cutiuțele și frunzele foșnesc doar la refren.', s: { obiecte: coloanaCuv([['g1', '🪵 bețele: bătaia egală'], ['g2', '🌰 cojile: ritmul cuvintelor'], ['g3', '🍂 foșnitoarele: doar la refren']], 110, { m: 24 }, 90) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau să cânt tot timpul, fără pauză?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci orchestra s-ar încurca! Fiecare grupă intră la semnul dirijorului și le ascultă pe celelalte. Iar instrumentele cântă mai încet decât vocile, ca să se audă cuvintele.' },
  { c: 'B', q: { text: 'Cine arată orchestrei când să înceapă și când să se oprească?', var: ['dirijorul', 'cel mai înalt copil', 'nimeni'], corect: 'dirijorul', bine: 'Corect! Toți urmărim mâinile dirijorului.', rau: 'Dirijorul arată când începem și când ne oprim.' } },
  { c: 'B', q: { text: 'De ce cântă instrumentele mai încet decât vocile?', var: ['să se audă cuvintele', 'ca să adormim', 'să nu obosim'], corect: 'să se audă cuvintele', bine: 'Bravo! Instrumentele însoțesc cântecul, nu îl acoperă.', rau: 'Instrumentele cântă mai încet ca să se audă cuvintele cântecului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum regula cea mai importantă: nimic din ce folosim nu punem în gură, în nas sau în ureche. Nici nuci, nici ghinde, nici pietricele.', s: { obiecte: [{ k: 'stop', e: '🚫', l: 'nimic în gură, nas sau ureche', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Spălăm pietricelele și ghindele înainte de joc. Bețele trebuie să fie netede, fără așchii, și nu le îndreptăm niciodată spre colegi.', s: { obiecte: rand([['sapun', '🧼', 'spălăm'], ['bete', '🪵', 'netede, fără așchii']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg are alergie la nuci, lăsăm cojile de nucă deoparte și folosim pietricele sau bețe. După joc, ne spălăm pe mâini.' },
  { c: 'B', q: { text: 'Unde nu punem niciodată nucile, ghindele și pietricelele?', var: ['în gură', 'în cutiuță', 'pe bancă'], corect: 'în gură', bine: 'Corect! Nimic în gură, în nas sau în ureche.', rau: 'Nu punem nimic în gură, în nas sau în ureche. Pot fi periculoase.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: natura ne dă instrumente, dirijorul ne arată când intrăm, iar noi cântăm în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Orchestra din natură', randuri: ['Bețe, coji de nucă, pietricele, ghinde', 'Dirijorul arată când intrăm', 'Cântăm mai încet decât vocile', 'Nimic în gură, nas sau ureche'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bețele țin ritmul, cojile de nucă țăcăne, ghindele din cutiuță foșnesc. Urmărim dirijorul și nu punem nimic în gură.' });
  return [
    e('🪵 Două bețe uscate, lovite între ele, fac...', 'Ce fac două bețe uscate, lovite între ele?', 'un ritm clar', ['o melodie lungă', 'un fluierat']),
    e('🌰 Cojile de nucă lovite între ele...', 'Ce fac cojile de nucă lovite între ele?', 'țăcăne', ['fluieră', 'miorlăie']),
    e('Ghindele într-o cutiuță închisă fac...', null, 'un foșnet', ['un fluierat', 'liniște']),
    e('Când începe orchestra ne arată...', null, 'dirijorul', ['ceasul', 'vântul']),
    e('Bețele bune pentru orchestră sunt...', null, 'netede, fără așchii', ['ascuțite', 'ude și rupte']),
    e('Pietricelele și ghindele nu le punem...', null, 'în gură', ['în cutiuță', 'pe bancă']),
  ];
}
