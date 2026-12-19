// Matematică, clasa a III-a: Corpurile geometrice: fețe, muchii, vârfuri (cub, paralelipiped dreptunghic); cilindrul, conul, sfera; ce se rostogolește; desfășurarea cilindrului. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-corpuri', titlu: 'Corpurile geometrice: fețe, muchii, vârfuri', icon: '🧊', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-corpuri-geometrice'] };
export const CAPITOLE = ['Pornim', 'Fețe, muchii, vârfuri', 'Corpurile rotunde', 'Desfășurarea', 'Regula'];

const svg = (corp, w = 160, h = 140) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o cutie (cub sau paralelipiped) desenată în perspectivă: față (x0, y0, l, h), adâncimea (dx, dy);
// muchiile ascunse sunt punctate; opțional: vârfurile ca puncte, o față colorată, muchiile verticale evidențiate
const cutie = (l, h, { varfuri = false, fata = false, verticale = false, cul = '#3b82f6' } = {}) => {
  const x0 = 20, y0 = 40, dx = 36, dy = -26;
  const A = [x0, y0 + h], B = [x0 + l, y0 + h], C = [x0 + l, y0], D = [x0, y0];
  const [E, F, G, H] = [A, B, C, D].map(([x, y]) => [x + dx, y + dy]);
  const L = (p, q, c = '#fff8dc', w = 3.5, dash = '') => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  let s = `<polygon points="${[A, B, C, D].join(' ')}" fill="${cul}" fill-opacity="${fata ? 0.9 : 0.45}"/><polygon points="${[D, C, G, H].join(' ')}" fill="${cul}" fill-opacity=".3"/><polygon points="${[B, F, G, C].join(' ')}" fill="${cul}" fill-opacity=".2"/>`;
  s += L(A, E, '#fff8dc', 2, '5 5') + L(E, F, '#fff8dc', 2, '5 5') + L(E, H, '#fff8dc', 2, '5 5');
  const vc = verticale ? '#f472b6' : '#fff8dc';
  s += L(A, B) + L(B, C) + L(C, D) + L(D, A) + L(D, H) + L(C, G) + L(H, G) + L(G, F) + L(B, F);
  if (verticale) s += L(A, D, vc, 5) + L(B, C, vc, 5) + L(F, G, vc, 5) + L(E, H, vc, 4, '5 5');
  if (varfuri) s += [A, B, C, D, E, F, G, H].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fde68a"/>`).join('');
  return svg(s, x0 + l + dx + 20, y0 + h + 20);
};
const CUB = (o) => cutie(90, 90, o);
const PAR = (o) => cutie(150, 70, { cul: '#a855f7', ...o });
const CILINDRU = svg('<rect x="40" y="26" width="80" height="88" fill="#16a34a"/><ellipse cx="80" cy="114" rx="40" ry="13" fill="#16a34a"/><ellipse cx="80" cy="26" rx="40" ry="13" fill="#86efac"/>');
const CON = svg('<polygon points="80,10 38,112 122,112" fill="#f59e0b"/><ellipse cx="80" cy="112" rx="42" ry="13" fill="#d97706"/><circle cx="80" cy="10" r="5" fill="#fde68a"/>');
const SFERA = svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="80" cy="70" r="56" fill="url(#g)"/>');
const DESF = svg('<rect x="30" y="50" width="200" height="70" fill="#86efac" stroke="#fff8dc" stroke-width="3"/><circle cx="130" cy="25" r="22" fill="#16a34a" stroke="#fff8dc" stroke-width="3"/><circle cx="130" cy="145" r="22" fill="#16a34a" stroke="#fff8dc" stroke-width="3"/>', 260, 170);

const fig = (k, img, x = 312, y = 170, m = 280) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știi deja cum arată cubul, sfera, cilindrul și conul. Azi le cercetăm ca niște ingineri: le numărăm fețele, muchiile și vârfurile.' },
  { c: 'C', poza: 'gandeste', t: 'Muchii? Ca muchia mesei, de care mă lovesc uneori?' },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Exact! Fețele sunt părțile plate ale unui corp. Muchia este linia unde se întâlnesc două fețe. Vârful este colțul unde se întâlnesc mai multe muchii.', s: { obiecte: [fig('cub', CUB({ fata: true }), 220, 180, 280), et('e1', 'față: partea plată', 500, 110, '#bfdbfe'), et('e2', 'muchie: o linie', 500, 180, '#fbcfe8'), et('e3', 'vârf: un colț', 500, 250, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Cubul are șase fețe, toate pătrate egale: sus, jos, în față, în spate, în stânga și în dreapta. Un zar are câte un număr pe fiecare față, de la unu la șase.', s: { obiecte: [fig('cub', CUB(), 220, 180, 280), { k: 'zar', e: '🎲', m: 100, x: 490, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Cubul are douăsprezece muchii: patru sus, patru jos și patru care stau în picioare. Și are opt vârfuri: patru sus și patru jos. Muchiile din spate le desenăm punctat, pentru că nu se văd.', s: { obiecte: [fig('cub', CUB({ varfuri: true, verticale: true }), 312, 160, 240)], creta: ['muchii: 4 + 4 + 4 = 12', 'vârfuri: 4 + 4 = 8'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte vârfuri are un cub?', var: [8, 6, 12], corect: 8, bine: 'Bravo! Patru vârfuri sus și patru jos: opt vârfuri.', rau: 'Numărăm colțurile: patru sus și patru jos. Cubul are opt vârfuri.' }, s: { obiecte: [fig('cub', CUB({ varfuri: true }), 312, 180, 280)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cutia de pantofi are tot șase fețe, dar ele sunt dreptunghiuri. Acest corp se numește paralelipiped dreptunghic. Anul trecut i-am spus cuboid. Ca și cubul, are douăsprezece muchii și opt vârfuri.', s: { obiecte: [fig('par', PAR({ varfuri: true }), 250, 180, 330), { k: 'cutie', e: '📦', m: 90, x: 520, y: 170 }] } },
  { c: 'B', q: { text: 'Ce fel de fețe are paralelipipedul dreptunghic?', var: ['dreptunghiuri', 'cercuri', 'triunghiuri'], corect: 'dreptunghiuri', bine: 'Corect! Fețele lui sunt dreptunghiuri, ca la o cutie de pantofi.', rau: 'Uită-te la cutia de pantofi: fiecare față a ei este un dreptunghi.' }, s: { obiecte: [fig('par', PAR({ fata: true }), 312, 180, 330)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cilindrul are două fețe plate, numite baze, care sunt cercuri. Între ele are o față curbă. Conul are o singură bază, tot un cerc, și un vârf.', s: { obiecte: [fig('cil', CILINDRU, 190, 170, 200), fig('con', CON, 434, 170, 200), et('e1', 'cilindru: 2 baze', 190, 300, '#bbf7d0'), et('e2', 'con: o bază, un vârf', 434, 300, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Sfera nu are nicio față plată, nicio muchie și niciun vârf. De aceea se rostogolește în orice direcție, ca o minge.', s: { obiecte: [fig('sfera', SFERA, 250, 170, 220), { k: 'minge', e: '⚽', m: 90, x: 490, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cilindrul se rostogolește când stă culcat, dar poate să stea și în picioare, pe o bază!', s: { obiecte: [fig('cil', CILINDRU, 312, 170, 220)] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine observat! Corpurile care au o față curbă se pot rostogoli: sfera, cilindrul și conul. Corpurile cu toate fețele plate, ca cubul, doar alunecă.', s: { obiecte: [fig('sfera', SFERA, 110, 170, 150), fig('cil', CILINDRU, 260, 170, 150), fig('con', CON, 410, 170, 150), fig('cub', CUB(), 545, 175, 130)] } },
  { c: 'B', q: { text: 'Care corp nu se poate rostogoli?', var: ['cubul', 'sfera', 'cilindrul'], corect: 'cubul', bine: 'Bravo! Cubul are numai fețe plate: poate doar să alunece.', rau: 'Sfera și cilindrul au fețe curbe și se rostogolesc. Cubul are doar fețe plate.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă desfacem eticheta de pe o cutie de conserve și îi scoatem capacele, obținem un dreptunghi și două cercuri. Aceasta este desfășurarea cilindrului.', s: { obiecte: [fig('cil', CILINDRU, 150, 170, 180), { k: 'conserva', e: '🥫', m: 60, x: 150, y: 300 }, fig('desf', DESF, 430, 175, 300)] } },
  { c: 'B', q: { text: 'Câte baze are cilindrul?', var: [2, 1, 0], corect: 2, bine: 'Corect! Cilindrul are două baze, două cercuri: sus și jos.', rau: 'Cilindrul are un cerc sus și unul jos: două baze.' } },
  { c: 'B', q: { text: 'Câte muchii are paralelipipedul dreptunghic?', var: [12, 8, 6], corect: 12, bine: 'Perfect! Ca și cubul: patru sus, patru jos și patru în picioare.', rau: 'Numărăm ca la cub: patru muchii sus, patru jos și patru în picioare. Douăsprezece.' }, s: { obiecte: [fig('par', PAR({ verticale: true }), 312, 180, 330)] } },
  { c: 'C', poza: 'bucuros', t: 'Cubul și paralelipipedul au fețe, muchii și vârfuri. Sfera nu are niciunul!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre corpuri.', s: { obiecte: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Cubul și paralelipipedul: șase fețe, douăsprezece muchii, opt vârfuri.', 'Cilindrul are două baze. Conul are o bază și un vârf.', 'Sfera, cilindrul și conul se rostogolesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cubul și paralelipipedul: 6 fețe, 12 muchii, 8 vârfuri. Corpurile cu fețe curbe se rostogolesc.' });
  return [
    e('Câte fețe are cubul?', null, 6, [4, 8]),
    e('Câte vârfuri are paralelipipedul dreptunghic?', null, 8, [6, 12]),
    e('Linia unde se întâlnesc două fețe se numește…', 'Cum se numește linia unde se întâlnesc două fețe?', 'muchie', ['vârf', 'bază']),
    e('Care corp nu are niciun vârf?', null, 'sfera', ['conul', 'cubul']),
    e('🥫 O cutie de conserve are forma unui…', 'O cutie de conserve are forma unui corp geometric. Care?', 'cilindru', ['con', 'cub']),
    e('Câte baze are conul?', null, 'una', ['două', 'niciuna']),
  ];
}
