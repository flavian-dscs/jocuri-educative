// Matematică, clasa a III-a: Volumul lichidelor: litrul, submultiplii (dl, cl, ml) și multiplii (dal, hl, kl); vasul gradat; alegem unitatea potrivită (fără transformări). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-litrul', titlu: 'Litrul, multiplii și submultiplii lui', icon: '🥛', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-volum-litrul'] };
export const CAPITOLE = ['Pornim', 'Mai mici decât litrul', 'Mai mari decât litrul', 'Măsurăm', 'Regula'];

// o cană gradată de un litru, cu 10 liniuțe (decilitri), plină cu apă până la `dl` decilitri
const cana = (dl) => {
  const y0 = 200, pas = 17;
  let s = `<rect x="40" y="22" width="110" height="183" fill="#f8fafc" fill-opacity=".9"/><rect x="40" y="${y0 - dl * pas}" width="110" height="${dl * pas}" fill="#60a5fa" fill-opacity=".85"/>`;
  s += '<path d="M40 22 V200 Q40 210 50 210 H140 Q150 210 150 200 V22" fill="none" stroke="#fff" stroke-width="5"/><path d="M150 50 Q190 60 186 110 Q182 150 150 160" fill="none" stroke="#fff" stroke-width="5"/>';
  for (let i = 1; i <= 10; i++) s += `<line x1="40" y1="${y0 - i * pas}" x2="${i % 5 ? 60 : 72}" y2="${y0 - i * pas}" stroke="#1e293b" stroke-width="${i % 5 ? 2 : 3.5}"/>` + (i % 5 ? '' : `<text x="${i === 10 ? 100 : 98}" y="${y0 - i * pas + 6}" font-size="15" font-family="Arial" font-weight="700" fill="#1e293b" text-anchor="middle">${i === 10 ? '1 l' : '5 dl'}</text>`);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220">${s}</svg>`)}`;
};
const C = (dl, x = 312) => ({ k: 'cana', img: cana(dl), x, y: 175, m: 240, h: 264 });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Știi deja litrul și mililitrul. Azi aflăm că litrul are o familie la fel de mare ca metrul.' },
  { c: 'C', poza: 'gandeste', t: 'Ca la metru? Cu deci, centi și mili?', s: { obiecte: [{ k: 'sticla', e: '🥛', m: 120, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Exact, ai observat! Submultiplii litrului sunt decilitrul, centilitrul și mililitrul. Uite o cană gradată de un litru: are zece liniuțe, iar fiecare înseamnă un decilitru. Un litru are zece decilitri.', s: { obiecte: [C(10, 220), et('e1', '1 l = 10 dl', 470, 170, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Și aici, fiecare unitate e de zece ori mai mică decât cea de dinaintea ei. Un decilitru are zece centilitri, iar un centilitru are zece mililitri.', s: { obiecte: [], creta: ['1 l = 10 dl', '1 dl = 10 cl', '1 cl = 10 ml', '!1 l = 1000 ml'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Un pahar mic de suc are cam doi decilitri. O linguriță de sirop are cinci mililitri. Iar o cutie mare de suc are doi litri.', s: { obiecte: [{ k: 'a', e: '🥤', m: 80, x: 130, y: 160, l: 'cam 2 dl' }, { k: 'b', e: '🥄', m: 80, x: 312, y: 160, l: '5 ml' }, { k: 'c', e: '🧃', m: 80, x: 494, y: 160, l: '2 l' }], creta: [] } },
  { c: 'B', q: { text: 'Câți decilitri are un litru?', var: [10, 100, 1000], corect: 10, bine: 'Bravo! Un litru are zece decilitri: cele zece liniuțe ale cănii.', rau: 'Cana de un litru are zece liniuțe, câte un decilitru fiecare: zece decilitri.' }, s: { obiecte: [C(10)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Multiplii litrului sunt decalitrul, cu zece litri, hectolitrul, cu o sută de litri, și kilolitrul, cu o mie de litri.', s: { obiecte: [], creta: ['1 dal = 10 l', '1 hl = 100 l', '1 kl = 1000 l'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'O găleată plină are cam un decalitru. Un butoi mare poate avea un hectolitru. Iar o cisternă, câțiva kilolitri.', s: { obiecte: [{ k: 'a', e: '🪣', m: 80, x: 130, y: 160, l: 'cam 1 dal' }, { k: 'b', e: '🛢️', m: 80, x: 312, y: 160, l: '1 hl' }, { k: 'c', e: '🚛', m: 80, x: 494, y: 160, l: 'câțiva kl' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ai grijă la nume, că seamănă! Decalitrul este de zece ori mai mare decât litrul. Decilitrul este de zece ori mai mic decât litrul.', s: { obiecte: [et('e1', 'decalitru = 10 l', 312, 120, '#bbf7d0', 30), et('e2', '10 decilitri = 1 l', 312, 220, '#bfdbfe', 30)] } },
  { c: 'B', q: { text: 'Care este mai mare: decalitrul sau decilitrul?', var: ['decalitrul', 'decilitrul'], corect: 'decalitrul', bine: 'Corect! Decalitrul are zece litri, iar decilitrul e doar o parte dintr-un litru.', rau: 'Decalitrul are zece litri. Decilitrul e mai mic decât un litru. Deci decalitrul e mai mare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lichidele le măsurăm cu vase gradate. Citim liniuța până la care ajunge apa. Aici, apa ajunge la a treia liniuță: în cană sunt trei decilitri.', s: { obiecte: [C(3, 220), et('e1', '3 dl', 470, 170, '#fde68a', 34)] } },
  { c: 'B', q: { text: 'Câtă apă este în cană?', var: ['șapte decilitri', 'cinci decilitri', 'un litru'], corect: 'șapte decilitri', bine: 'Bravo! Apa a trecut de liniuța lungă a lui cinci cu încă două liniuțe: șapte decilitri.', rau: 'Liniuța lungă din mijloc înseamnă cinci decilitri. Apa urcă încă două liniuțe: șapte decilitri.' }, s: { obiecte: [C(7)] } },
  { c: 'B', poza: 'arata', t: 'Cât lichid încape într-un vas se numește capacitatea vasului. Capacitatea cănii noastre este de un litru, chiar și atunci când e goală.', s: { obiecte: [C(0)] } },
  { c: 'B', q: { text: 'În ce unitate măsurăm apa dintr-o piscină mare?', var: ['hectolitri', 'mililitri', 'decilitri'], corect: 'hectolitri', bine: 'Corect! Într-o piscină încape foarte multă apă, așa că folosim unități mari.', rau: 'Mililitrii și decilitrii sunt pentru cantități mici. Pentru o piscină folosim unități mari, ca hectolitrul.' }, s: { obiecte: [{ k: 'p', e: '🏊', m: 120, x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'Mama cumpără 3 cutii de suc, a câte 2 l. Câți litri de suc are?', rostit: 'Mama cumpără trei cutii de suc, fiecare de câte doi litri. Câți litri de suc are?', var: ['6 l', '5 l', '32 l'], corect: '6 l', bine: 'Perfect! Trei ori doi fac șase litri.', rau: 'Avem trei cutii a câte doi litri: trei ori doi fac șase litri.' }, s: { obiecte: [{ k: 'a', e: '🧃', m: 80, x: 180, y: 150, l: '2 l' }, { k: 'b', e: '🧃', m: 80, x: 312, y: 150, l: '2 l' }, { k: 'c', e: '🧃', m: 80, x: 444, y: 150, l: '2 l' }], creta: ['3 × 2 = ?'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Decalitrul e mai mare, decilitrul e mai mic, iar litrul stă la mijloc. Exact ca la metru!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte familia litrului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Litrul și familia lui', randuri: ['Mai mari: kilolitrul, hectolitrul, decalitrul.', 'Mai mici: decilitrul, centilitrul, mililitrul.', 'Un litru = 10 decilitri = 1000 de mililitri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'kl, hl, dal, l, dl, cl, ml: fiecare e de 10 ori mai mare decât următorul. 1 l = 1000 ml.' });
  return [
    e('Câți mililitri are un litru?', null, 1000, [100, 10]),
    e('Câți litri are un hectolitru?', null, 100, [10, 1000]),
    e('Care unitate este cea mai mică?', null, 'mililitrul', ['decilitrul', 'litrul']),
    e('În ce unitate măsurăm siropul de tuse?', null, 'mililitri', ['hectolitri', 'decalitri']),
    e('La o petrecere sunt 5 l de suc. Copiii beau 2 l. Câți litri rămân?', 'La o petrecere sunt cinci litri de suc. Copiii beau doi litri. Câți litri rămân?', '3 l', ['7 l', '2 l']),
    e('Care este mai mare: un decalitru sau un decilitru?', null, 'decalitrul', ['decilitrul']),
  ];
}
