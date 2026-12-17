// Matematică, clasa a III-a: Fracțiile (doimi, treimi, pătrimi). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-fractii', titlu: 'Fracțiile: jumătate, treime, sfert', icon: '🍕', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: '3-matematica-fractii-3', programa: ['3-matematica-diviziuni-intreg', '3-matematica-fractia-numarator-numitor'], joc: '/games/matematica-aventurilor/' };
export const CAPITOLE = ['Pornim', 'Părți egale', 'Încearcă tu', 'Regula'];

// o pizza (cerc) tăiată în `n` felii egale, din care `col` sunt colorate
const pizza = (n, col) => {
  const felii = n === 1 ? `<circle cx="60" cy="60" r="52" fill="${col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>` : Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
    return `<path d="M60,60 L${p(a0)} A52,52 0 ${1 / n > 0.5 ? 1 : 0} 1 ${p(a1)} Z" fill="${i < col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>`;
  }).join('');
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${felii}</svg>`)}`;
};
const fr = (n, col, x = 312, y = 130, m = 190) => ({ k: `p${x}`, img: pizza(n, col), x, y, m });
const scris = (w, x = 312) => ({ k: `s${x}`, w, box: true, bg: '#fde68a', m: 34, x, y: 300 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi împărțim o pizza și învățăm fracțiile.' },
  { c: 'C', poza: 'gandeste', t: 'Fracții? Sună complicat, dar îmi place pizza!', s: { obiecte: [fr(1, 0)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tăiem pizza în două părți egale. Fiecare parte este o doime, adică o jumătate. Scriem: unu supra doi.', s: { obiecte: [fr(2, 1), scris('1/2')] } },
  { c: 'B', poza: 'arata', t: 'Numărul de jos se numește numitor: ne spune în câte părți egale am tăiat. Numărul de sus se numește numărător: ne spune câte părți am luat.', s: { obiecte: [fr(2, 1, 200), { k: 'f', w: '1/2', box: true, bg: '#fde68a', m: 44, x: 460, y: 130 }, { k: 'n1', w: 'sus: numărătorul', box: true, bg: '#fed7aa', m: 22, x: 460, y: 240 }, { k: 'n2', w: 'jos: numitorul', box: true, bg: '#bfdbfe', m: 22, x: 460, y: 310 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă tăiem în patru părți egale, fiecare parte este o pătrime, adică un sfert. Unu supra patru.', s: { obiecte: [fr(4, 1), scris('1/4')] } },
  { c: 'B', q: { text: 'Ce fracție e colorată?', rostit: 'Pizza e tăiată în trei părți egale și o parte e colorată. Ce fracție este?', var: ['1/3', '1/2', '3/1'], corect: '1/3', bine: 'Bravo! O treime: unu supra trei.', rau: 'Trei părți egale, una colorată: unu supra trei.' }, s: { obiecte: [fr(3, 1)] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă mănânc trei felii din patru?', s: { obiecte: [fr(4, 3)] } },
  { c: 'B', poza: 'arata', t: 'Atunci ai mâncat trei pătrimi: trei supra patru. Numărătorul trei arată câte ai luat, numitorul patru în câte ai tăiat.', s: { obiecte: [fr(4, 3), scris('3/4')] } },
  { c: 'B', q: { text: 'Ce fracție e colorată?', rostit: 'Ce fracție din pizza este colorată?', var: ['2/6', '6/2', '2/4'], corect: '2/6', bine: 'Corect! Două șesimi: numitorul șase, numărătorul doi.', rau: 'Șase felii egale, două colorate: două supra șase.' }, s: { obiecte: [fr(6, 2)] } },
  { c: 'B', q: { text: 'Care e mai mare: 3/4 sau 1/4?', rostit: 'Care fracție este mai mare: trei pătrimi sau o pătrime?', var: ['3/4', '1/4'], corect: '3/4', bine: 'Perfect! Același numitor, deci câștigă cea cu numărătorul mai mare: trei felii sunt mai mult decât una.', rau: 'Ambele pizza au patru felii. Trei felii sunt mai mult decât una: trei pătrimi e mai mare.' }, s: { obiecte: [fr(4, 3, 180, 140, 170), fr(4, 1, 444, 140, 170), scris('3/4', 180), scris('1/4', 444)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum citim și scriem o fracție.', s: { obiecte: [], card: { titlu: '⭐ Fracțiile', randuri: ['Numitorul (jos): în câte părți egale am împărțit.', 'Numărătorul (sus): câte părți am luat.', '1/2 = doime, 1/3 = treime, 1/4 = pătrime (sfert).'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numitorul (jos): în câte părți egale. Numărătorul (sus): câte părți luăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un sfert se scrie…', 'Cum se scrie un sfert?', '1/4', ['4/1', '1/2']),
    e('O jumătate se scrie…', 'Cum se scrie o jumătate?', '1/2', ['2/1', '1/3']),
    e('Tort în 8 felii, mănânci 3', 'Un tort e tăiat în opt felii egale. Mănânci trei. Ce fracție ai mâncat?', '3/8', ['8/3', '3/5']),
    e('Mai mare: 2/5 sau 4/5?', 'Care este mai mare: două cincimi sau patru cincimi?', '4/5', ['2/5']),
    e('Câte sferturi fac un întreg?', 'Câte sferturi fac un întreg?', 4, [2, 1]),
    e('Numitorul lui 3/7 este…', 'Care este numitorul fracției trei supra șapte?', 7, [3, 10]),
  ];
}
