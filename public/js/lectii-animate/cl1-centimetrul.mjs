// Matematică și explorarea mediului, clasa I: Măsurăm cu rigla; centimetrul; metrul (1 m = 100 cm). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-centimetrul', titlu: 'Măsurăm cu rigla: centimetrul și metrul', icon: '📏', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-centimetrul'] };
export const CAPITOLE = ['Pornim', 'Rigla', 'Măsurăm corect', 'Metrul', 'Regula'];

// o riglă de 15 cm desenată (SVG); deasupra ei, o bandă colorată de la „de la” până la „de la + lung”
const CM = 34, X0 = 25;
const rigla = (lung = 0, culoare = '#ef4444', dela = 0) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 120">';
  if (lung) s += `<rect x="${X0 + dela * CM}" y="12" width="${lung * CM}" height="26" rx="6" fill="${culoare}" stroke="#1e293b" stroke-width="2"/>`;
  s += '<rect x="5" y="48" width="550" height="64" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
  for (let i = 0; i <= 15; i++) {
    const x = X0 + i * CM;
    s += `<line x1="${x}" y1="48" x2="${x}" y2="74" stroke="#1e293b" stroke-width="2"/>`;
    s += `<text x="${x}" y="98" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`;
    if (i < 15) s += `<line x1="${x + CM / 2}" y1="48" x2="${x + CM / 2}" y2="62" stroke="#1e293b" stroke-width="1.5"/>`;
  }
  s += '</svg>';
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const pe = (lung, culoare, dela = 0, y = 130) => ({ k: 'rigla', img: rigla(lung, culoare, dela), x: 312, y, m: 560, h: 120 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm cu rigla și învățăm o unitate de măsură nouă: centimetrul.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa pregătitoare am măsurat cu palma. De ce avem nevoie de riglă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Palmele noastre nu sunt la fel de mari. Dacă măsurăm aceeași bancă, eu număr mai puține palme, iar tu mai multe. Rigla este la fel pentru toată lumea!', s: { obiecte: [{ k: 'p1', e: '✋', l: 'palma mea', x: 200, y: 150, m: 110 }, { k: 'p2', e: '✋', l: 'palma ta', x: 430, y: 165, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Pe riglă sunt liniuțe și numere. De la o liniuță mare până la următoarea este un centimetru. Pe scurt, îl scriem cu literele c și m.', s: { obiecte: [pe(1, '#22c55e')], creta: ['1 centimetru = 1 cm'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Măsurăm așa: punem capătul creionului exact la zero. Apoi citim numărul unde se termină. Creionul acesta are șapte centimetri.', s: { obiecte: [pe(7, '#3b82f6')], creta: ['creionul: 7 cm'] } },
  { c: 'B', q: { text: 'Câți centimetri are panglica?', rostit: 'Panglica pornește de la zero. Câți centimetri are?', var: ['5 cm', '6 cm', '4 cm'], corect: '5 cm', bine: 'Bravo! Panglica se termină la cinci: are cinci centimetri.', rau: 'Pornim de la zero și citim unde se termină panglica: la cinci. Are cinci centimetri.' }, s: { obiecte: [pe(5, '#ef4444')], creta: [] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dacă guma nu pornește de la zero, ci de la doi?', s: { obiecte: [pe(4, '#a855f7', 2)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci numărăm centimetrii, unul câte unul: de la doi până la șase sunt patru centimetri. De aceea e mai ușor să pornim mereu de la zero.', s: { creta: ['de la 2 la 6: 4 cm'] } },
  { c: 'B', q: { text: 'Creionul roșu are 9 cm. Creionul albastru are 12 cm. Care este mai lung?', rostit: 'Creionul roșu are nouă centimetri. Creionul albastru are doisprezece centimetri. Care este mai lung?', var: ['cel albastru', 'cel roșu'], corect: 'cel albastru', bine: 'Corect! Doisprezece centimetri sunt mai mult decât nouă.', rau: 'Comparăm numerele: doisprezece este mai mare decât nouă. Creionul albastru este mai lung.' }, s: { obiecte: [pe(9, '#ef4444', 0, 100), { k: 'r2', img: rigla(12, '#3b82f6'), x: 312, y: 250, m: 560, h: 120 }], creta: [] } },
  { c: 'B', q: { text: '10 cm + 5 cm = ?', rostit: 'Lipim cap la cap o bandă de zece centimetri și una de cinci centimetri. Cât măsoară împreună?', var: ['15 cm', '5 cm', '105 cm'], corect: '15 cm', bine: 'Bravo! Zece plus cinci fac cincisprezece centimetri.', rau: 'Adunăm lungimile: zece plus cinci fac cincisprezece centimetri.' }, s: { obiecte: [], creta: ['10 cm + 5 cm = ? cm'], cretaY: 150 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lucrurile mari, ca ușa, tabla sau clasa, le măsurăm cu metrul. Un metru are o sută de centimetri.', s: { obiecte: [{ k: 'u', e: '🚪', l: 'ușa', x: 150, y: 140, m: 110 }, { k: 'rg', e: '📏', l: 'rigla', x: 470, y: 150, m: 70 }], creta: ['!1 m = 100 cm'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Croitorul folosește un metru de croitorie, moale, din pânză. Constructorul folosește o ruletă care se strânge într-o cutiuță.', s: { obiecte: [{ k: 'u', e: '🧵', l: 'croitorul', x: 200, y: 150, m: 100 }, { k: 'rg', e: '👷', l: 'constructorul', x: 430, y: 150, m: 100 }], creta: [] } },
  { c: 'B', q: { text: 'Cu ce măsurăm mai ușor lungimea clasei?', var: ['cu metrul', 'cu guma', 'cu o riglă mică'], corect: 'cu metrul', bine: 'Corect! Clasa e mare: o măsurăm cu metrul.', rau: 'Clasa e foarte lungă. O măsurăm cu metrul sau cu ruleta.' } },
  { c: 'B', q: { text: 'Câți centimetri are un metru?', var: [100, 10, 50], corect: 100, bine: 'Bravo! Un metru are o sută de centimetri.', rau: 'Un metru are o sută de centimetri.' }, s: { obiecte: [], creta: ['1 m = ? cm'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Lucrurile mici le măsor în centimetri, iar pe cele mari în metri.', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pornim de la zero pe riglă și citim unde se termină obiectul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Centimetrul și metrul', randuri: ['Măsurăm cu rigla, pornind de la 0.', 'Lucrurile mici: în centimetri.', 'Un metru are 100 de centimetri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe riglă pornim de la zero. Un metru are o sută de centimetri.' });
  return [
    e('Cu ce măsurăm lungimea unui creion?', null, 'cu rigla', ['cu cântarul', 'cu ceasul']),
    e('Câți centimetri are un metru?', null, 100, [10, 50]),
    e('8 cm + 2 cm = ?', 'Opt centimetri plus doi centimetri. Câți centimetri fac?', '10 cm', ['6 cm', '82 cm']),
    e('Panglica merge de la 0 la 9 pe riglă. Cât măsoară?', 'Panglica merge de la zero la nouă pe riglă. Câți centimetri măsoară?', '9 cm', ['10 cm', '8 cm']),
    e('Ce măsurăm în metri?', null, 'lungimea curții', ['o gumă', 'un nasture']),
    e('Un creion are 12 cm, altul are 15 cm. Cu cât este mai lung al doilea?', 'Un creion are doisprezece centimetri, altul are cincisprezece centimetri. Cu câți centimetri este mai lung al doilea?', '3 cm', ['27 cm', '5 cm']),
  ];
}
