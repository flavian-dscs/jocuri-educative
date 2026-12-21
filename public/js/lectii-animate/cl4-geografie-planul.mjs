// Geografie, clasa a IV-a: Planul – desenul unui loc văzut de sus, micșorat, cu legendă și cu nordul sus. Vedere din
// față și vedere de sus; planul clasei (cu legendă), planul locuinței; planul școlii, al cartierului și al localității:
// cu cât locul e mai mare, cu atât îl micșorăm mai mult și desenăm mai puține amănunte. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-planul', titlu: 'Planul clasei, al locuinței, al școlii și al localității', icon: '📐', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-planul'] };
export const CAPITOLE = ['Pornim', 'Văzut de sus', 'Planul clasei', 'Planuri tot mai mari', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 26, c: '#fde68a' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

// aceeași masă: din față și de sus
const MASA = { k: 'masa', img: svg(`<rect x="40" y="70" width="170" height="16" fill="#a16207"/><rect x="52" y="86" width="12" height="80" fill="#a16207"/><rect x="186" y="86" width="12" height="80" fill="#a16207"/>${txt(125, 200, 'din față', 20, '#fde68a')}<rect x="320" y="50" width="170" height="110" fill="#a16207"/>${txt(405, 200, 'de sus: planul', 20, '#bbf7d0')}`, 540, 220), x: 312, y: 170, m: 540, h: 220 };
// planul clasei (desen 400 × 280)
const banci = Array.from({ length: 9 }, (_, i) => `<rect x="${70 + (i % 3) * 100}" y="${110 + Math.floor(i / 3) * 55}" width="60" height="26" fill="#f59e0b"/>`).join('');
const PLAN_CLASA = { k: 'plan', img: svg(`<rect x="10" y="10" width="380" height="260" fill="#fefce8" stroke="#374151" stroke-width="6"/><rect x="130" y="14" width="140" height="10" fill="#16a34a"/><rect x="290" y="40" width="60" height="30" fill="#a16207"/>${banci}<rect x="6" y="60" width="9" height="50" fill="#38bdf8"/><rect x="6" y="170" width="9" height="50" fill="#38bdf8"/><rect x="384" y="200" width="12" height="50" fill="#fefce8"/><line x1="388" y1="250" x2="350" y2="214" stroke="#374151" stroke-width="3"/>`, 400, 280), x: 220, y: 185, m: 400, h: 280 };
const leg = (k, w, y, bg = '#ffffff') => et(k, w, 525, y, bg, 18);
const LEGENDA = [leg('lt', 'Legenda', 50, '#e0f2fe'), leg('l1', '🟩 tabla', 95), leg('l2', '🟫 catedra', 135), leg('l3', '🟧 o bancă', 175), leg('l4', '🟦 fereastra', 215), leg('l5', '╲ ușa', 255), leg('n', 'N ↑', 305, '#bfdbfe')];
// planul unei locuințe (desen 400 × 280)
const camera = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#374151" stroke-width="5"/>${txt(x + w / 2, y + h / 2 + 6, t)}`;
const LOCUINTA = { k: 'plan', img: svg(camera(10, 10, 220, 150, '#fde68a', 'sufrageria') + camera(230, 10, 160, 150, '#bfdbfe', 'dormitorul') + camera(10, 160, 140, 110, '#bbf7d0', 'bucătăria') + camera(150, 160, 120, 110, '#e5e7eb', 'holul') + camera(270, 160, 120, 110, '#fecaca', 'baia'), 400, 280), x: 312, y: 185, m: 400, h: 280 };
const SCARA = [
  ob('p1', '🪑', 'clasa', 60, 140, 54), sag('s1', 122, 140), ob('p2', '🏠', 'locuința', 184, 140, 54), sag('s2', 246, 140),
  ob('p3', '🏫', 'școala', 312, 140, 54), sag('s3', 378, 140), ob('p4', '🏘️', 'cartierul', 440, 140, 54), sag('s4', 502, 140), ob('p5', '🏙️', 'localitatea', 564, 140, 54),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi devenim desenatori de planuri. Cu un plan bun, oricine își găsește drumul într-un loc nou.', s: { obiecte: [ob('g', '📐', '', 220, 160, 110), ob('h', '📝', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut un plan la intrarea în spital. Arăta toate holurile și camerele, ca văzute de sus!' },

  // Văzut de sus
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai observat bine! Planul arată un loc văzut de sus, ca de o pasăre. Privește masa: din față îi vedem picioarele, dar de sus vedem doar un dreptunghi. Pe plan, masa este dreptunghiul.', s: { obiecte: [MASA] } },
  { c: 'B', poza: 'arata', t: 'Planul este mult mai mic decât locul adevărat: îl micșorăm de multe ori, dar păstrăm formele și mărimile potrivite între ele. Apoi folosim semne, pe care le explicăm într-o legendă.' },
  { c: 'B', q: { text: 'Cum privim un loc atunci când îi desenăm planul?', var: ['de sus', 'din față', 'din lateral'], corect: 'de sus', bine: 'Corect! Planul arată locul văzut de sus.', rau: 'Din față sau din lateral facem un desen obișnuit. Planul arată locul văzut de sus.' } },

  // Planul clasei
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată planul unei clase. Fiecare culoare înseamnă ceva, iar legenda din dreapta ne spune ce: tabla, catedra, băncile, ferestrele și ușa. Săgeata arată nordul, sus.', s: { obiecte: [PLAN_CLASA, ...LEGENDA] } },
  { c: 'B', q: { text: 'Ce înseamnă dreptunghiurile portocalii de pe plan?', var: ['băncile', 'ferestrele', 'tabla'], corect: 'băncile', bine: 'Bravo! Legenda arată că portocaliul înseamnă o bancă.', rau: 'Ne uităm în legendă: portocaliul este o bancă. Albastrul e fereastra, iar verdele, tabla.' }, s: { obiecte: [PLAN_CLASA, ...cu(LEGENDA, 'l3', { lumina: true })] } },
  { c: 'B', q: { text: 'Pe ce perete al clasei sunt ferestrele?', var: ['pe peretele de vest', 'pe peretele de est', 'pe peretele de nord'], corect: 'pe peretele de vest', bine: 'Corect! Nordul e sus, deci peretele din stânga este spre vest.', rau: 'Nordul e sus, deci stânga planului este vestul. Ferestrele sunt pe peretele din stânga, cel de vest.' }, s: { obiecte: [PLAN_CLASA, ...cu(LEGENDA, ['l4', 'n'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Planul locuinței arată camerele: sufrageria, dormitorul, bucătăria, holul și baia. Din hol intrăm în celelalte camere.', s: { obiecte: [LOCUINTA] } },
  { c: 'B', q: { text: 'Pe planul locuinței, ce cameră este între bucătărie și baie?', var: ['holul', 'dormitorul', 'sufrageria'], corect: 'holul', bine: 'Bravo! Holul este la mijloc, între bucătărie și baie.', rau: 'Privește rândul de jos al planului: bucătăria, apoi holul, apoi baia. Între ele este holul.' } },

  // Planuri tot mai mari
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem face planul școlii, al cartierului și chiar al întregii localități. Cu cât locul este mai mare, cu atât îl micșorăm mai mult.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Pe planul localității nu mai încap băncile sau mesele. Desenăm doar străzile, clădirile importante, parcurile și apele.', s: { obiecte: cu(SCARA, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe care plan desenăm cele mai puține amănunte?', var: ['planul localității', 'planul clasei', 'planul locuinței'], corect: 'planul localității', bine: 'Corect! Localitatea e foarte mare, deci o micșorăm cel mai mult și păstrăm doar ce e important.', rau: 'Cu cât locul e mai mare, cu atât îl micșorăm mai mult. Localitatea e cea mai mare, deci are cele mai puține amănunte.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă desenez planul camerei mele, văzut de sus, cu legendă și cu nordul sus!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face dintr-un desen un plan adevărat.', s: { obiecte: [], card: { titlu: '⭐ Planul', randuri: ['Planul arată un loc văzut de sus, micșorat.', 'Păstrăm formele și mărimile potrivite între ele.', 'Legenda explică semnele. Nordul este sus.', 'Loc mai mare → micșorat mai mult → mai puține amănunte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: văzut de sus, micșorat, cu legendă și cu nordul sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Planul arată un loc văzut:', null, 'de sus', ['din față', 'de jos']),
    e('Ce explică legenda unui plan?', null, 'ce înseamnă semnele', ['cine a desenat planul', 'cât costă planul'], 'Legenda explică semnele și culorile de pe plan.'),
    e('Pe plan, nordul este de obicei:', null, 'sus', ['jos', 'în dreapta']),
    e('Care plan cuprinde locul cel mai mare?', null, 'planul localității', ['planul clasei', 'planul școlii'], 'Localitatea cuprinde școlile, casele, străzile.'),
    e('Văzută de sus, o masă dreptunghiulară apare ca:', null, 'un dreptunghi', ['patru picioare', 'un cerc'], 'De sus vedem doar fața de deasupra a mesei.'),
    e('Planul este față de locul adevărat:', null, 'mai mic', ['mai mare', 'la fel de mare'], 'Planul este un desen micșorat.'),
  ];
}
