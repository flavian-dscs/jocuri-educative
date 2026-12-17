// Matematică și explorarea mediului, clasa I: Capacitatea; plin, gol, pe jumătate; măsurăm cu paharul; litrul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-capacitatea-litrul', titlu: 'Câtă apă încape? Capacitatea și litrul', icon: '🥛', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-capacitatea-litrul'] };
export const CAPITOLE = ['Pornim', 'Plin și gol', 'Cu paharul', 'Litrul', 'Regula'];

// un vas desenat (SVG), umplut cu apă cât arată „plin” (de la 0 la 1): pahar sau sticlă (cu eticheta „1 l”)
const vas = (plin, tip = 'pahar') => {
  const corp = tip === 'sticla' ? { x: 15, y: 40, w: 70, h: 110 } : { x: 18, y: 20, w: 64, h: 130 };
  const apa = corp.h * plin;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160">';
  s += `<defs><clipPath id="c"><rect x="${corp.x}" y="${corp.y}" width="${corp.w}" height="${corp.h}" rx="12"/></clipPath></defs>`;
  if (tip === 'sticla') s += `<rect x="38" y="6" width="24" height="36" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="4"/><rect x="34" y="2" width="32" height="10" rx="3" fill="#2563eb"/>`;
  s += `<rect x="${corp.x}" y="${corp.y}" width="${corp.w}" height="${corp.h}" rx="12" fill="#f8fafc"/>`;
  if (plin) s += `<rect clip-path="url(#c)" x="${corp.x}" y="${corp.y + corp.h - apa}" width="${corp.w}" height="${apa}" fill="#60a5fa"/>`;
  s += `<rect x="${corp.x}" y="${corp.y}" width="${corp.w}" height="${corp.h}" rx="12" fill="none" stroke="#334155" stroke-width="4"/>`;
  if (tip === 'sticla') s += '<rect x="22" y="80" width="56" height="30" rx="4" fill="#fff" stroke="#334155" stroke-width="2"/><text x="50" y="102" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">1 l</text>';
  s += '</svg>';
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const v = (k, plin, x, y = 140, alt = {}) => ({ k, img: vas(plin, alt.tip), x, y, m: alt.m || 100, h: (alt.m || 100) * 1.6, l: alt.l });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm câtă apă încape în pahare, în sticle și în găleți.' },
  { c: 'C', poza: 'gandeste', t: 'Cum măsurăm apa? Nu o putem pune pe riglă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate! Uite trei pahare. Primul este plin. Al doilea este gol. Al treilea este pe jumătate plin.', s: { obiecte: [v('a', 1, 156, 140, { l: 'plin' }), v('b', 0, 312, 140, { l: 'gol' }), v('c', 0.5, 468, 140, { l: 'pe jumătate' })] } },
  { c: 'B', q: { text: 'Care pahar este gol?', var: ['primul', 'al doilea', 'al treilea'], corect: 'al treilea', bine: 'Bravo! În al treilea pahar nu este deloc apă: este gol.', rau: 'Paharul gol nu are deloc apă. Este al treilea.' }, s: { obiecte: [v('a', 0.5, 156, 140, { l: 'primul' }), v('b', 1, 312, 140, { l: 'al doilea' }), v('c', 0, 468, 140, { l: 'al treilea' })] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Câtă apă încape într-o sticlă? Umplem un pahar și îl turnăm în sticlă, din nou și din nou. După patru pahare, sticla s-a umplut.', s: { obiecte: [v('s', 1, 120, 150, { tip: 'sticla', m: 130 }), v('p1', 1, 290, 150, { m: 60 }), v('p2', 1, 370, 150, { m: 60 }), v('p3', 1, 450, 150, { m: 60 }), v('p4', 1, 530, 150, { m: 60 })], creta: ['sticla = 4 pahare'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Spunem că în sticlă încap patru pahare. Capacitatea arată cât lichid încape într-un vas.' },
  { c: 'B', q: { text: 'În ulcior încap 6 pahare, iar în cană 2 pahare. În care încape mai mult?', rostit: 'În ulcior încap șase pahare, iar în cană două pahare. În care încape mai mult?', var: ['în ulcior', 'în cană'], corect: 'în ulcior', bine: 'Corect! Șase pahare sunt mai multe decât două.', rau: 'Șase pahare sunt mai multe decât două: în ulcior încape mai mult.' }, s: { obiecte: [{ k: 'u', e: '🏺', l: '6 pahare', x: 200, y: 150, m: 110 }, { k: 'cn', e: '☕', l: '2 pahare', x: 430, y: 160, m: 80 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă paharul meu e mic și al tău e mare? Ne iese alt număr!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Exact! De aceea oamenii au ales o unitate la fel pentru toți: litrul. În sticla aceasta încape un litru de apă.', s: { obiecte: [v('s', 1, 312, 150, { tip: 'sticla', m: 150 })], creta: ['1 litru = 1 l'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Laptele, sucul și apa se vând în litri. Într-o găleată mare încap cam zece litri de apă.', s: { obiecte: [{ k: 'l1', e: '🥛', l: 'lapte', x: 130, y: 150, m: 90 }, { k: 'l2', e: '🧃', l: 'suc', x: 312, y: 150, m: 90 }, { k: 'l3', e: '🪣', l: 'găleată', x: 494, y: 150, m: 90 }], creta: [] } },
  { c: 'B', q: { text: 'Am 2 sticle de câte 1 litru, pline cu apă. Câtă apă am?', rostit: 'Am două sticle de câte un litru, pline cu apă. Câtă apă am?', var: ['2 l', '1 l', '3 l'], corect: '2 l', bine: 'Bravo! Un litru și încă un litru fac doi litri.', rau: 'Fiecare sticlă are un litru. Unu plus unu fac doi litri.' }, s: { obiecte: [v('s', 1, 220, 150, { tip: 'sticla', m: 120 }), v('s2', 1, 404, 150, { tip: 'sticla', m: 120 })] } },
  { c: 'B', q: { text: '3 l + 4 l = ?', rostit: 'Trei litri plus patru litri. Câți litri fac?', var: ['7 l', '1 l', '8 l'], corect: '7 l', bine: 'Corect! Trei plus patru fac șapte litri.', rau: 'Adunăm: trei plus patru fac șapte litri.' }, s: { obiecte: [], creta: ['3 l + 4 l = ? l'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce măsurăm în litri?', var: ['apa din găleată', 'lungimea băncii', 'înălțimea ușii'], corect: 'apa din găleată', bine: 'Bravo! Lichidele, ca apa, le măsurăm în litri.', rau: 'Lungimea o măsurăm în centimetri sau metri. Apa o măsurăm în litri.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acasă cumpărăm lapte în sticle de un litru!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: capacitatea arată cât încape într-un vas. Lichidele le măsurăm în litri.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Capacitatea', randuri: ['Capacitatea: cât lichid încape într-un vas.', 'Măsurăm cu paharul sau cu litrul.', 'Apa, laptele, sucul: în litri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Capacitatea arată cât lichid încape într-un vas. O măsurăm în litri.' });
  return [
    e('Un pahar fără pic de apă este:', 'Un pahar fără pic de apă este plin sau gol?', 'gol', ['plin', 'pe jumătate']),
    e('În ce măsurăm laptele?', null, 'în litri', ['în centimetri', 'în lei']),
    e('5 l + 5 l = ?', 'Cinci litri plus cinci litri. Câți litri fac?', '10 l', ['5 l', '55 l']),
    e('În găleată sunt 10 l de apă. Scoatem 3 l. Câți litri rămân?', 'În găleată sunt zece litri de apă. Scoatem trei litri. Câți litri rămân?', '7 l', ['13 l', '3 l']),
    e('În care vas încape cea mai multă apă?', null, 'în cadă', ['în ceașcă', 'în lingură']),
    e('În sticlă încap 5 pahare. Câte pahare umplem cu apa din sticla plină?', 'În sticlă încap cinci pahare. Câte pahare umplem cu apa din sticla plină?', 5, [4, 10]),
  ];
}
