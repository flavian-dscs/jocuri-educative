// Matematică și explorarea mediului, clasa a II-a: Lungimea: metrul, centimetrul, milimetrul (1 m = 100 cm, 1 cm = 10 mm); alegem unitatea potrivită. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-metrul-cm-mm', titlu: 'Metrul, centimetrul și milimetrul', icon: '📏', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-metrul-cm-mm'] };
export const CAPITOLE = ['Pornim', 'Milimetrul', 'Ce unitate?', 'Transformăm', 'Regula'];

// o riglă mărită, de la 0 la 5 cm, cu toate liniuțele de milimetru; deasupra, o bandă lungă de `mm` milimetri
const MM = 10, X0 = 30;
const rigla = (mm = 0, culoare = '#ef4444') => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 130">';
  if (mm) s += `<rect x="${X0}" y="10" width="${mm * MM}" height="26" rx="4" fill="${culoare}" stroke="#1e293b" stroke-width="2"/>`;
  s += '<rect x="5" y="46" width="550" height="78" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
  for (let i = 0; i <= 50; i++) {
    const x = X0 + i * MM, lung = i % 10 === 0 ? 30 : i % 5 === 0 ? 21 : 13;
    s += `<line x1="${x}" y1="46" x2="${x}" y2="${46 + lung}" stroke="#1e293b" stroke-width="${i % 10 ? 1.5 : 2.5}"/>`;
    if (i % 10 === 0) s += `<text x="${x}" y="110" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i / 10}</text>`;
  }
  s += '<text x="535" y="110" font-size="16" font-family="Arial" text-anchor="end" fill="#1e293b">cm</text></svg>';
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const pe = (mm, culoare, y = 120) => ({ k: 'rigla', img: rigla(mm, culoare), x: 312, y, m: 560, h: 130 });
const UNITATI = rand([['u1', '🏟️', 'în metri'], ['u2', '📒', 'în centimetri'], ['u3', '🐜', 'în milimetri']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm lungimi cu metrul, cu centimetrul și cu o unitate foarte mică: milimetrul.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că un metru are o sută de centimetri. Dar cum măsor o furnică? E mai mică decât un centimetru!', s: { obiecte: [{ k: 'f', e: '🐜', m: 90, x: 312, y: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne uităm de aproape la riglă. Între două numere, centimetrul e împărțit în zece bucățele mici. Fiecare bucățică este un milimetru.', s: { obiecte: [pe(10, '#22c55e')], creta: ['1 cm = 10 mm'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Milimetrul îl scriem pe scurt cu literele m și m. Furnica aceasta are cam cinci milimetri.', s: { obiecte: [pe(5, '#a855f7'), { k: 'f', e: '🐜', m: 40, x: 55, y: 225 }], creta: ['furnica: 5 mm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți milimetri are 1 cm?', rostit: 'Câți milimetri are un centimetru?', var: ['10 mm', '100 mm', '1 mm'], corect: '10 mm', bine: 'Bravo! Un centimetru are zece milimetri.', rau: 'Numărăm liniuțele mici dintre zero și unu: sunt zece. Un centimetru are zece milimetri.' }, s: { obiecte: [pe(10, '#22c55e')], creta: ['1 cm = ? mm'], cretaY: 260 } },
  { c: 'B', q: { text: 'Cât de lungă este banda?', rostit: 'Banda trece de numărul doi și mai are trei liniuțe mici. Cât de lungă este?', var: ['2 cm și 3 mm', '3 cm și 2 mm', '23 cm'], corect: '2 cm și 3 mm', bine: 'Corect! Doi centimetri întregi și încă trei milimetri.', rau: 'Banda ajunge la doi centimetri întregi, apoi mai are trei liniuțe mici: doi centimetri și trei milimetri.' }, s: { obiecte: [pe(23, '#3b82f6')], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru lucruri mari folosim metrul. Un metru are o sută de centimetri. Un pas mare al unui adult are cam un metru.', s: { obiecte: [{ k: 'pas', e: '🚶', m: 110, x: 312, y: 130 }], creta: ['1 m = 100 cm', '1 cm = 10 mm'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Alegem unitatea potrivită. Terenul de sport îl măsurăm în metri. Caietul, în centimetri. Furnica sau grosimea unei monede, în milimetri.', s: { obiecte: UNITATI, creta: [] } },
  { c: 'B', q: { text: 'În ce măsurăm lungimea unei gărgărițe?', var: ['în milimetri', 'în metri'], corect: 'în milimetri', bine: 'Bravo! Gărgărița e foarte mică: are doar câțiva milimetri.', rau: 'Gărgărița e mai mică decât un centimetru. O măsurăm în milimetri.' }, s: { obiecte: [{ k: 'g', e: '🐞', m: 90, x: 312, y: 150 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă am doi metri de sfoară? Câți centimetri sunt?', s: { obiecte: [{ k: 'sf', e: '🧶', m: 90, x: 312, y: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare metru are o sută de centimetri. Doi metri au două sute de centimetri. La fel, doi centimetri au douăzeci de milimetri.', s: { creta: ['1 m = 100 cm', '!2 m = 200 cm', '!2 cm = 20 mm'], cretaY: 220 } },
  { c: 'B', q: { text: '3 m = ? cm', rostit: 'Câți centimetri au trei metri?', var: ['300 cm', '30 cm', '3 cm'], corect: '300 cm', bine: 'Corect! Trei metri au trei sute de centimetri.', rau: 'Fiecare metru are o sută de centimetri: o sută, două sute, trei sute.' }, s: { obiecte: [], creta: ['3 m = ? cm'], cretaY: 150 } },
  { c: 'B', q: { text: '5 cm = ? mm', rostit: 'Câți milimetri au cinci centimetri?', var: ['50 mm', '5 mm', '500 mm'], corect: '50 mm', bine: 'Bravo! Cinci ori zece egal cincizeci de milimetri.', rau: 'Fiecare centimetru are zece milimetri: zece, douăzeci, treizeci, patruzeci, cincizeci.' }, s: { obiecte: [pe(50, '#f97316')], creta: ['5 cm = ? mm'], cretaY: 260 } },
  { c: 'B', q: { text: 'O sfoară are 1 m. Tăiem 40 cm. Cât rămâne?', rostit: 'O sfoară are un metru. Tăiem patruzeci de centimetri. Câți centimetri rămân?', var: ['60 cm', '40 cm', '140 cm'], corect: '60 cm', bine: 'Perfect! Un metru are o sută de centimetri. O sută minus patruzeci egal șaizeci.', rau: 'Transformăm întâi: un metru are o sută de centimetri. O sută minus patruzeci egal șaizeci de centimetri.' }, s: { obiecte: [{ k: 'sf', e: '✂️', m: 80, x: 312, y: 120 }], creta: ['1 m = 100 cm', '100 cm − 40 cm = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Metrul e cel mai mare, apoi centimetrul, iar milimetrul e cel mai mic.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unitățile de măsură pentru lungime.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metrul, centimetrul, milimetrul', randuri: ['Un metru are 100 de centimetri.', 'Un centimetru are 10 milimetri.', 'Lucruri mari: metri. Mici: centimetri. Foarte mici: milimetri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un metru are o sută de centimetri. Un centimetru are zece milimetri.' });
  return [
    e('Câți milimetri are 1 cm?', 'Câți milimetri are un centimetru?', '10 mm', ['100 mm', '1 mm']),
    e('Câți centimetri are 1 m?', 'Câți centimetri are un metru?', '100 cm', ['10 cm', '1000 cm']),
    e('4 m = ? cm', 'Câți centimetri au patru metri?', '400 cm', ['40 cm', '4 cm']),
    e('7 cm = ? mm', 'Câți milimetri au șapte centimetri?', '70 mm', ['7 mm', '700 mm']),
    e('În ce măsurăm înălțimea unui bloc?', null, 'în metri', ['în milimetri', 'în centimetri']),
    e('50 cm + 50 cm = ?', 'Cincizeci de centimetri plus cincizeci de centimetri. Cât fac?', '1 m', ['100 m', '10 cm']),
  ];
}
