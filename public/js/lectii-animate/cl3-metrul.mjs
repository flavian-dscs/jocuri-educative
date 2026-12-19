// Matematică, clasa a III-a: Lungimea: metrul, submultiplii (dm, cm, mm) și multiplii (dam, hm, km), de zece ori mai mici / mai mari; alegem unitatea și instrumentul potrivit (fără transformări). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-metrul', titlu: 'Metrul, multiplii și submultiplii lui', icon: '📏', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-lungime-metrul'] };
export const CAPITOLE = ['Pornim', 'Mai mici decât metrul', 'Mai mari decât metrul', 'Alegem unitatea', 'Regula'];

// o bandă de un metru, împărțită în 10 decimetri (unul colorat)
const BANDA = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 90"><rect x="10" y="20" width="520" height="40" fill="#fde68a" stroke="#fff" stroke-width="3"/><rect x="10" y="20" width="52" height="40" fill="#f97316"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${10 + i * 52}" y1="14" x2="${10 + i * 52}" y2="66" stroke="#1e293b" stroke-width="${i % 10 ? 2 : 4}"/>`).join('')}<text x="36" y="84" font-size="15" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">1 dm</text><text x="270" y="13" font-size="14" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">1 m</text></svg>`)}`;
const banda = (y = 130) => ({ k: 'banda', img: BANDA, x: 312, y, m: 540, h: 90 });
const UNITATI = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const scara = (lum = 'm', y = 200) => UNITATI.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: 60 + i * 84, y, bg: u === lum ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff' }));
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Metrul are o familie mare: frați mai mici și frați mai mari. Azi îi cunoaștem pe toți.' },
  { c: 'C', poza: 'gandeste', t: 'Pe cei mici îi știu: centimetrul și milimetrul, de pe riglă!', s: { obiecte: [{ k: 'rigla', e: '📏', m: 120, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Bravo! Pe aceștia îi numim submultiplii metrului, pentru că sunt mai mici decât el. Între metru și centimetru mai este unul: decimetrul. Un metru are zece decimetri.', s: { obiecte: [banda()], creta: ['1 m = 10 dm'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Fiecare unitate este de zece ori mai mică decât cea dinaintea ei. Un decimetru are zece centimetri, iar un centimetru are zece milimetri.', s: { obiecte: [banda(80)], creta: ['1 m = 10 dm', '1 dm = 10 cm', '1 cm = 10 mm'], cretaY: 170 } },
  { c: 'B', q: { text: 'Câți centimetri are un decimetru?', var: [10, 100, 1], corect: 10, bine: 'Corect! Un decimetru are zece centimetri. Pe riglă, de la zero la zece.', rau: 'Fiecare unitate e de zece ori mai mare decât următoarea: un decimetru are zece centimetri.' } },
  { c: 'B', poza: 'arata', t: 'Un decimetru e cam cât lățimea palmei unui om mare. Ți-l poți aminti ușor: un creion nou are cam doi decimetri.', s: { obiecte: [{ k: 'palma', e: '✋', m: 110, x: 200, y: 160 }, { k: 'creion', e: '✏️', m: 110, x: 430, y: 160 }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Frații mai mari ai metrului se numesc multipli. Decametrul are zece metri, hectometrul are o sută de metri, iar kilometrul are o mie de metri.', s: { obiecte: [], creta: ['1 dam = 10 m', '1 hm = 100 m', '!1 km = 1000 m'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Pe kilometru îl folosim cel mai des: pentru drumul până la bunici sau pentru lungimea unui râu. Kilo înseamnă o mie.', s: { obiecte: [{ k: 'masina', e: '🚗', m: 90, x: 200, y: 170 }, et('ind', 'Bunica: 15 km', 430, 170, '#bbf7d0', 28)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Kilo, ca la kilogram? Atunci și kilogramul are o mie de grame!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Kilo înseamnă o mie peste tot. Acum să așezăm toată familia în ordine, de la cel mai mare la cel mai mic. Metrul stă la mijloc.', s: { obiecte: [...scara(), et('mari', 'mai mari ←', 150, 120, '#bbf7d0'), et('mici', '→ mai mici', 480, 120, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Care unitate este mai mare decât metrul?', var: ['kilometrul', 'decimetrul', 'milimetrul'], corect: 'kilometrul', bine: 'Bravo! Kilometrul are o mie de metri.', rau: 'Decimetrul și milimetrul sunt mai mici decât metrul. Kilometrul este mai mare: are o mie de metri.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru fiecare lungime alegem unitatea potrivită. Distanța dintre două orașe: kilometri. Lungimea clasei: metri. Lungimea unui caiet: centimetri. Grosimea unei monede: milimetri.', s: { obiecte: [{ k: 'a', e: '🛣️', m: 70, x: 90, y: 150, l: 'km' }, { k: 'b', e: '🏫', m: 70, x: 238, y: 150, l: 'm' }, { k: 'c', e: '📒', m: 70, x: 386, y: 150, l: 'cm' }, { k: 'd', e: '🪙', m: 70, x: 534, y: 150, l: 'mm' }] } },
  { c: 'B', q: { text: 'În ce unitate măsurăm distanța dintre două orașe?', var: ['kilometri', 'centimetri', 'milimetri'], corect: 'kilometri', bine: 'Corect! Distanțele mari se măsoară în kilometri.', rau: 'Între două orașe sunt distanțe foarte mari, așa că folosim kilometrul.' }, s: { obiecte: [{ k: 'a', e: '🛣️', m: 130, x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'Ce unitate alegem pentru lungimea unei radiere?', var: ['centimetri', 'kilometri', 'metri'], corect: 'centimetri', bine: 'Bravo! O radieră e mică, o măsurăm în centimetri, cu rigla.', rau: 'O radieră e mică, încape în palmă. O măsurăm cu rigla, în centimetri.' }, s: { obiecte: [et('c', 'radiera', 312, 160, '#fecdd3', 40)] } },
  { c: 'B', poza: 'arata', t: 'Avem și instrumente diferite. Rigla, pentru caiet. Metrul de croitorie, pentru haine. Ruleta, pentru mobila din cameră. Iar pentru drumuri, mașina are un aparat care numără kilometrii.', s: { obiecte: [{ k: 'a', e: '📒', m: 70, x: 90, y: 160, l: 'rigla' }, { k: 'b', e: '👕', m: 70, x: 238, y: 160, l: 'metrul de croitorie' }, { k: 'c', e: '🛋️', m: 70, x: 386, y: 160, l: 'ruleta' }, { k: 'd', e: '🚗', m: 70, x: 534, y: 160, l: 'kilometrajul' }] } },
  { c: 'B', q: { text: 'Care este mai lung: 1 km sau 900 m?', rostit: 'Care drum este mai lung: un kilometru sau nouă sute de metri?', var: ['1 km', '900 m'], corect: '1 km', bine: 'Perfect! Un kilometru are o mie de metri, iar o mie e mai mult decât nouă sute.', rau: 'Un kilometru înseamnă o mie de metri. O mie de metri e mai mult decât nouă sute de metri.' }, s: { obiecte: [], creta: ['1 km = 1000 m', '1000 m ? 900 m'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Kilometrul e cel mai mare, milimetrul e cel mai mic, iar metrul stă la mijloc!', s: { obiecte: scara(), creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte familia metrului.', s: { obiecte: [], card: { titlu: '⭐ Metrul și familia lui', randuri: ['Mai mari: kilometrul, hectometrul, decametrul.', 'Mai mici: decimetrul, centimetrul, milimetrul.', 'Un kilometru = 1000 de metri. Un metru = 10 decimetri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'km, hm, dam, m, dm, cm, mm: fiecare e de 10 ori mai mare decât următorul. 1 km = 1000 m.' });
  return [
    e('Câți decimetri are un metru?', null, 10, [100, 1000]),
    e('Câți metri are un kilometru?', null, 1000, [100, 10]),
    e('Care unitate este cea mai mică?', null, 'milimetrul', ['decimetrul', 'metrul']),
    e('În ce unitate măsurăm lungimea unui teren de fotbal?', null, 'metri', ['milimetri', 'kilometri']),
    e('Maria merge 2 km până la școală și 2 km înapoi. Câți kilometri merge?', 'Maria merge doi kilometri până la școală și doi kilometri înapoi. Câți kilometri merge în total?', '4 km', ['2 km', '22 km']),
    e('Care este ordinea corectă, de la mare la mic?', null, 'kilometru, metru, centimetru', ['metru, kilometru, centimetru', 'centimetru, metru, kilometru']),
  ];
}
