// Arte vizuale și abilități practice, clasa a IV-a: compoziția și dominanta cromatică – dominanta (culorile care se văd
// cel mai mult și dau starea tabloului); recapitulăm culorile (primare, binare, calde, reci, nuanțe și tonuri); ziua
// însorită (dominantă caldă și luminoasă, umbre scurte) și ziua ploioasă (dominantă rece și întunecată, cer cenușiu,
// ploaie oblică, bălți, umbrela ca pată caldă); regulile stabilite înainte de lucru (dominanta, orizontul, centrul de
// interes, planurile); compoziția pornind de la cuvinte-cheie; compoziții simple pe calculator sau pe tabletă (pensula,
// găleata, anularea, salvarea); atelierul: același parc, însorit și ploios, cu guașă netoxică. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-dominanta-cromatica', titlu: 'Compoziția și dominanta cromatică: zi însorită, zi ploioasă', icon: '🌦️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-dominanta-cromatica'] };
export const CAPITOLE = ['Pornim', 'Culorile', 'Dominanta', 'Compoziția', 'Atelierul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const pata = (k, w, bg, x, y, c = '#ffffff', m = 20) => ({ k, w, box: true, bg, c, m, x, y });
const IMG = (k, img, x, y, m) => ({ k, img, x, y, m, h: Math.round((m * 200) / 300) });

// același parc, în două feluri de vreme
const VREME = {
  soare: { cer: '#7dd3fc', cer2: '#e0f2fe', iarba: '#a3e635', coroana: '#65a30d', perete: '#fde68a', acoperis: '#f97316', haina: '#facc15' },
  ploaie: { cer: '#475569', cer2: '#94a3b8', iarba: '#3f6212', coroana: '#14532d', perete: '#94a3b8', acoperis: '#334155', haina: '#1e3a8a' },
};
const parc = (v) => {
  const p = VREME[v];
  return svg(
    `<defs><linearGradient id="c${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.cer}"/><stop offset="1" stop-color="${p.cer2}"/></linearGradient></defs>` +
      `<rect width="300" height="200" rx="10" fill="url(#c${v})"/><rect y="130" width="300" height="70" fill="${p.iarba}"/>` +
      (v === 'soare'
        ? '<circle cx="250" cy="40" r="20" fill="#facc15"/>' + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${(250 + 26 * Math.cos(a)).toFixed(1)}" y1="${(40 + 26 * Math.sin(a)).toFixed(1)}" x2="${(250 + 36 * Math.cos(a)).toFixed(1)}" y2="${(40 + 36 * Math.sin(a)).toFixed(1)}" stroke="#f59e0b" stroke-width="4"/>`; }).join('')
        : '<ellipse cx="90" cy="34" rx="60" ry="20" fill="#334155"/><ellipse cx="210" cy="30" rx="70" ry="22" fill="#1e293b"/>') +
      `<rect x="30" y="86" width="70" height="50" fill="${p.perete}"/><polygon points="22,88 108,88 65,56" fill="${p.acoperis}"/><rect x="56" y="108" width="18" height="28" fill="#78350f"/>` +
      `<rect x="196" y="100" width="10" height="44" fill="#78350f"/><circle cx="201" cy="88" r="28" fill="${p.coroana}"/>` +
      (v === 'soare' ? '<ellipse cx="214" cy="146" rx="22" ry="4" fill="#4d7c0f"/>' : '<ellipse cx="150" cy="176" rx="36" ry="7" fill="#94a3b8"/><ellipse cx="250" cy="160" rx="24" ry="5" fill="#94a3b8"/>') +
      `<circle cx="140" cy="128" r="7" fill="#f6c79f"/><rect x="133" y="135" width="14" height="20" rx="3" fill="${p.haina}"/><path d="M136 155 v14 M144 155 v14" stroke="${INCHIS}" stroke-width="3"/>` +
      (v === 'ploaie'
        ? '<path d="M118 120 A22 18 0 0 1 162 120 Z" fill="#dc2626"/><line x1="149" y1="104" x2="149" y2="142" stroke="#111827" stroke-width="2"/>' + Array.from({ length: 30 }, (_, i) => `<line x1="${10 + (i % 10) * 30 + Math.floor(i / 10) * 9}" y1="${50 + Math.floor(i / 10) * 40}" x2="${2 + (i % 10) * 30 + Math.floor(i / 10) * 9}" y2="${66 + Math.floor(i / 10) * 40}" stroke="#e2e8f0" stroke-width="2"/>`).join('')
        : ''),
    300, 200,
  );
};
const SOARE = parc('soare'), PLOAIE = parc('ploaie');
const DOUA = [IMG('soare', SOARE, 165, 160, 290), IMG('ploaie', PLOAIE, 459, 160, 290), et('d1', 'dominantă caldă, luminoasă', 165, 280, 17, '#fed7aa'), et('d2', 'dominantă rece, întunecată', 459, 280, 17, '#bfdbfe')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pictăm vremea. Vom picta același parc de două ori: o dată într-o zi însorită și o dată într-o zi ploioasă.', s: { obiecte: rand([['s', '☀️', 'zi însorită'], ['p', '🌧️', 'zi ploioasă']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum pictezi ploaia? E doar apă, nu are culoare!' },
  { c: 'B', poza: 'arata', t: 'Ploaia schimbă culorile a tot ce e în jur. Secretul este dominanta cromatică: culoarea sau grupul de culori care se vede cel mai mult într-un tablou. Dominanta dă starea tabloului.', s: { obiecte: [], creta: ['dominanta cromatică =', 'culorile care se văd cel mai mult', 'și dau starea tabloului'], cretaY: 130 } },

  // Culorile
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi repetăm. Culorile primare sunt galbenul, roșul și albastrul. Din amestecul lor două câte două ies culorile binare: portocaliul, verdele și violetul.', s: { creta: [], obiecte: [pata('g', 'galben', '#facc15', 130, 90, INCHIS), pata('r', 'roșu', '#dc2626', 312, 90), pata('a', 'albastru', '#2563eb', 494, 90), pata('p', 'portocaliu', '#f97316', 221, 200), pata('v', 'verde', '#16a34a', 403, 200), pata('vi', 'violet', '#7c3aed', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Galbenul, portocaliul și roșul sunt culori calde. Albastrul, verdele și violetul sunt culori reci. O nuanță este o culoare înclinată spre vecina ei, ca verdele gălbui. Un ton este o culoare mai deschisă, cu alb, sau mai închisă, cu negru.', s: { obiecte: [pata('t1', 'albastru + alb', '#93c5fd', 130, 120, INCHIS), pata('t2', 'albastru', '#2563eb', 312, 120), pata('t3', 'albastru + negru', '#1e3a8a', 494, 120), pata('n1', 'verde gălbui', '#84cc16', 221, 240, INCHIS), pata('n2', 'verde albăstrui', '#0f766e', 403, 240)] } },
  { c: 'B', q: { text: 'Cum obții un albastru mai deschis?', var: ['adaugi alb', 'adaugi negru', 'adaugi roșu'], corect: 'adaugi alb', bine: 'Corect! Albul deschide tonul culorii.', rau: 'Negrul închide culoarea, iar roșul o schimbă în violet. Ca să deschizi albastrul, adaugi alb.' } },

  // Dominanta
  { cap: 2, c: 'B', poza: 'arata', t: 'Iată parcul într-o zi însorită. Cerul e albastru deschis, soarele e galben, iarba e verde gălbui, casa e caldă. Domină culorile calde și tonurile deschise. Umbrele sunt scurte și clare. Tabloul pare vesel și plin de energie.', s: { obiecte: [IMG('soare', SOARE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Acum același parc într-o zi ploioasă. Cerul e cenușiu, norii sunt grei, copacul e verde închis. Domină culorile reci și tonurile închise. Ploaia cade în linii oblice, iar pe alee apar bălți. Tabloul pare liniștit, puțin melancolic.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'C', poza: 'bucuros', t: 'Dar umbrela roșie sare în ochi! E singura pată caldă din tot tabloul.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O pată mică, de altă culoare decât dominanta, atrage privirea. Ea devine centrul de interes al tabloului.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce dominantă are tabloul unei zile ploioase?', var: ['rece și întunecată', 'caldă și luminoasă', 'numai roșie'], corect: 'rece și întunecată', bine: 'Bravo! Cerul cenușiu și culorile reci, închise, arată ploaia.', rau: 'Într-o zi ploioasă cerul e cenușiu, iar culorile par reci și întunecate. Aceasta e dominanta.' } },

  // Compoziția
  { cap: 3, c: 'B', poza: 'arata', t: 'Înainte să pictăm, stabilim regulile compoziției. Alegem dominanta. Hotărâm unde e linia orizontului: mai sus sau mai jos, nu exact la mijloc. Alegem centrul de interes. Apoi așezăm lucrurile apropiate mari, în față, și pe cele îndepărtate mai mici, în spate.', s: { obiecte: [], creta: ['1. dominanta: caldă sau rece?', '2. orizontul: mai sus sau mai jos', '3. centrul de interes', '4. aproape: mare · departe: mic'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Uneori pornim de la cuvinte-cheie. De exemplu: vânt, frunze, umbrelă. Ne gândim ce vreme arată, alegem dominanta și apoi ce punem în tablou.', s: { creta: [], obiecte: [pata('k1', 'vânt', '#e0e7ff', 160, 120, INCHIS, 26), pata('k2', 'frunze', '#fed7aa', 312, 120, INCHIS, 26), pata('k3', 'umbrelă', '#fecaca', 464, 120, INCHIS, 26), { k: 'k4', e: '🍂', x: 312, y: 240, m: 80 }] } },
  { c: 'B', q: { text: 'Cuvintele-cheie sunt: plajă, înghețată, vară. Ce dominantă alegi?', var: ['caldă și luminoasă', 'rece și întunecată', 'numai gri'], corect: 'caldă și luminoasă', bine: 'Corect! Vara la plajă e soare și căldură, deci dominanta e caldă și luminoasă.', rau: 'Plaja, vara și înghețata ne duc cu gândul la soare. Dominanta potrivită e caldă și luminoasă.' } },
  { c: 'B', poza: 'arata', t: 'Putem compune și pe calculator sau pe tabletă, într-un program de desenat. Pensula trage linii, găleata umple o zonă cu culoare, iar formele gata făcute ne ajută la case și la nori. Dacă greșim, anulăm ultimul pas. La final salvăm lucrarea. Lucrăm cu un adult și facem pauze pentru ochi.', s: { obiecte: rand([['pc', '💻', 'calculator'], ['pen', '🖌️', 'pensula'], ['gal', '🪣', 'găleata'], ['sal', '💾', 'salvarea']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'În programul de desenat, ce unealtă umple o zonă întreagă cu o culoare?', var: ['găleata', 'radiera', 'lupa'], corect: 'găleata', bine: 'Bravo! Găleata umple dintr-un clic toată zona închisă.', rau: 'Radiera șterge, iar lupa mărește. Găleata umple o zonă întreagă cu o culoare.' } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pictăm noi. Ai nevoie de două foi, guașă netoxică, o pensulă groasă pentru cer, una subțire pentru detalii, o paletă, un pahar cu apă curată și un șervețel. Acoperă masa cu o foaie de ziar.', s: { obiecte: rand([['f', '📄', 'două foi'], ['g', '🎨', 'guașă netoxică'], ['p', '🖌️', 'pensule'], ['a', '🥛', 'apă curată']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pe ambele foi desenezi ușor același parc: orizontul, o casă, un copac și un copil. Pe prima foaie pictezi ziua însorită: cer albastru deschis, soare galben, iarbă verde gălbui, umbre scurte.', s: { obiecte: [IMG('soare', SOARE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Pe a doua foaie pictezi ziua ploioasă. Pentru cerul cenușiu-albăstrui amesteci albastru cu puțin negru și alb. Copacul îl faci verde închis. La final tragi linii oblice, subțiri, pentru ploaie și pictezi umbrela roșie.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Spală pensula între culori și nu o duce la gură. Schimbă apa când se murdărește. La sfârșit, pune lucrările la uscat, strânge masa și spală-te pe mâini.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Uau! Același parc pare alt loc. Unul râde, celălalt visează!' },
  { c: 'B', q: { text: 'Cum obții cerul cenușiu-albăstrui al unei zile ploioase?', var: ['albastru cu puțin negru și alb', 'galben cu portocaliu', 'roșu cu alb'], corect: 'albastru cu puțin negru și alb', bine: 'Corect! Negrul închide albastrul, iar albul îl face cenușiu și moale.', rau: 'Galbenul și roșul sunt calde. Cerul ploios îl obținem din albastru, cu puțin negru și alb.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alegem dominanta.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Dominanta cromatică', randuri: ['Dominanta: culorile care se văd cel mai mult', 'Zi însorită: calde, luminoase, umbre scurte', 'Zi ploioasă: reci, întunecate, ploaie oblică', 'O pată de altă culoare devine centrul de interes', 'Întâi regulile, apoi pictura'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dominanta e grupul de culori care se vede cel mai mult. Zi însorită: calde și luminoase. Zi ploioasă: reci și întunecate. Albul deschide, negrul închide.' });
  return [
    e('Culorile care se văd cel mai mult într-un tablou formează...', null, 'dominanta', ['conturul', 'rama']),
    e('☀️ O zi însorită are o dominantă...', 'Ce dominantă are o zi însorită?', 'caldă și luminoasă', ['rece și întunecată', 'numai gri']),
    e('🌧️ Ploaia bătută de vânt o pictăm cu linii...', 'Cu ce linii pictăm ploaia bătută de vânt?', 'oblice', ['orizontale', 'rotunde']),
    e('Ca să închizi tonul unei culori, adaugi...', null, 'negru', ['alb', 'galben']),
    e('☂️ Umbrela roșie într-un tablou ploios devine...', 'Ce devine umbrela roșie într-un tablou ploios?', 'centrul de interes', ['fundalul', 'dominanta']),
    e('În programul de desenat, anulăm o greșeală cu...', null, 'anularea ultimului pas', ['găleata', 'salvarea']),
  ];
}
