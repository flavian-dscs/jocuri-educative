// Matematică, clasa a IV-a: Unitățile de masă – kilogramul (unitatea principală), multiplii lui (chintalul, tona) și
// submultiplii (hectogramul, decagramul, gramul) pe „scara unităților”; transformări cu numere naturale: în jos înmulțim,
// în sus împărțim; mase scrise cu două unități (2 t 300 kg); bascula; comparăm mase aduse la aceeași unitate; o problemă
// cu încărcătura unui camion. Pas înainte față de cl3-kilogramul (acolo doar 1 kg = 1 000 g și 1 t = 1 000 kg). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-masa-transformari', titlu: 'Unități de masă: kilogramul, tona, chintalul', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-masa-tona-chintal'] };
export const CAPITOLE = ['Pornim', 'Scara unităților', 'Transformăm', 'Cântarul și problemele', 'Regula'];

// scara unităților: sus (stânga) unitățile mari, jos (dreapta) cele mici; între trepte, de câte ori e mai mare treapta de sus
const SCARA = [['t', 'tona'], ['q', 'chintalul'], ['kg', 'kilogramul'], ['hg', 'hectogramul'], ['dag', 'decagramul'], ['g', 'gramul']];
const FACT = ['× 10', '× 100', '× 10', '× 10', '× 10'];
const sx = (i) => 62 + i * 100, sy = (i) => 56 + i * 44;
const scara = (lum = [], fact = false) => SCARA.flatMap(([p, n], i) => [
  { k: `u-${p}`, w: p, l: n, box: true, bg: p === 'kg' ? '#fde68a' : i < 2 ? '#fecaca' : '#bbf7d0', m: 28, x: sx(i), y: sy(i), lumina: lum.includes(p) },
  ...(fact && i < SCARA.length - 1 ? [{ k: `f-${i}`, w: FACT[i], m: 17, c: '#fde68a', x: sx(i) + 60, y: sy(i) }] : []),
]);
const et = (k, w, x, y, bg = '#bfdbfe', m = 26) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
// afișajul unui cântar electronic
const ecran = (k, w, x = 312, y = 230) => ({ k, w, box: true, bg: '#0f172a', c: '#4ade80', m: 48, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai cântărit cu balanța și cu cântarul. Azi mergem mai departe: învățăm să transformăm masa din tone în kilograme, din kilograme în grame și invers.' },
  { c: 'C', poza: 'gandeste', t: 'De ce să transform? Un camion are aceeași masă, oricum aș scrie-o.', s: { obiecte: [ob('cam', '🚛', '', 312, 160, 130)] } },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, masa rămâne aceeași, doar o scriem în altă unitate. Camionul acesta are trei tone, adică trei mii de kilograme. Ca să comparăm sau să adunăm mase, le aducem întâi la aceeași unitate.', s: { obiecte: [ob('cam', '🚛', '', 312, 120, 110), et('m1', '3 t', 200, 260, '#fecaca', 36), { k: 'eg', w: '=', m: 40, c: '#fde68a', x: 312, y: 260 }, et('m2', '3 000 kg', 440, 260, '#fde68a', 36)] } },

  // Scara unităților
  { cap: 1, c: 'B', poza: 'arata', t: 'Unitatea principală pentru masă este kilogramul. Unitățile mai mari decât el se numesc multipli: chintalul și tona. Cele mai mici se numesc submultipli: hectogramul, decagramul și gramul.', s: { obiecte: scara(['kg']) } },
  { c: 'B', poza: 'arata', t: 'Sus pe scară stau unitățile mari. Un chintal are o sută de kilograme, iar o tonă are o mie de kilograme. Așadar, o tonă are zece chintale.', s: { obiecte: scara(['t', 'q'], true), creta: ['1 q = 100 kg', '1 t = 10 q = 1 000 kg'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Sub kilogram, fiecare treaptă este de zece ori mai mică decât cea de deasupra. Un kilogram are zece hectograme, adică o sută de decagrame, adică o mie de grame.', s: { obiecte: scara(['kg', 'hg', 'dag', 'g'], true), creta: ['1 kg = 10 hg = 100 dag = 1 000 g'], cretaY: 330 } },
  { c: 'B', q: { text: 'Câte kilograme are un chintal?', var: ['100', '1 000', '10'], corect: '100', bine: 'Corect! Un chintal are o sută de kilograme. O mie de kilograme are tona.', rau: 'Chintalul este mai mic decât tona: are o sută de kilograme. Zece chintale fac o tonă.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci un sac de cincizeci de kilograme e o jumătate de chintal. Doi saci fac un chintal!', s: { obiecte: [ob('s1', '🌾', '50 kg', 230, 150, 90), ob('s2', '🌾', '50 kg', 394, 150, 90)], creta: ['50 kg + 50 kg = 100 kg = 1 q'], cretaY: 290 } },

  // Transformăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Bravo! Acum regula. Când trecem la o unitate mai mică, coborâm pe scară și înmulțim. Din tone în kilograme înmulțim cu o mie: patru tone au patru mii de kilograme.', s: { obiecte: [], creta: ['mai mare → mai mică: înmulțim', '4 t = 4 × 1 000 kg = 4 000 kg'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Încă două exemple. Șase kilograme au șase ori o mie, adică șase mii de grame. Șapte chintale au șapte ori o sută, adică șapte sute de kilograme.', s: { creta: ['mai mare → mai mică: înmulțim', '6 kg = 6 × 1 000 g = 6 000 g', '7 q = 7 × 100 kg = 700 kg'], cretaY: 120 } },
  { c: 'B', q: { text: '5 t = ? kg', rostit: 'Câte kilograme au cinci tone?', var: ['5 000 kg', '500 kg', '50 kg'], corect: '5 000 kg', bine: 'Bravo! Cinci ori o mie fac cinci mii de kilograme.', rau: 'O tonă are o mie de kilograme, deci cinci tone au cinci ori o mie, adică cinci mii de kilograme.' }, s: { creta: ['5 t = ? kg'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Invers, de la o unitate mică la una mare, urcăm pe scară și împărțim. Opt mii de kilograme împărțit la o mie fac opt tone. Numărul se micșorează, pentru că unitatea e mai mare.', s: { creta: ['mai mică → mai mare: împărțim', '8 000 kg = (8 000 : 1 000) t = 8 t'], cretaY: 140 } },
  { c: 'B', q: { text: '3 000 g = ? kg', rostit: 'Câte kilograme sunt trei mii de grame?', var: [3, 30, 300], corect: 3, bine: 'Corect! Trei mii împărțit la o mie fac trei kilograme.', rau: 'Urcăm de la grame la kilograme, deci împărțim la o mie: trei mii împărțit la o mie fac trei.' }, s: { creta: ['3 000 g = ? kg'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Uneori masa se scrie cu două unități: două tone și trei sute de kilograme. Transformăm tonele în kilograme, apoi adunăm: două mii plus trei sute fac două mii trei sute de kilograme.', s: { creta: ['2 t 300 kg = 2 000 kg + 300 kg', '!2 t 300 kg = 2 300 kg'], cretaY: 140 } },
  { c: 'B', q: { text: '4 kg 250 g = ? g', rostit: 'Patru kilograme și două sute cincizeci de grame. Câte grame sunt în total?', var: ['4 250 g', '425 g', '4 025 g'], corect: '4 250 g', bine: 'Corect! Patru mii de grame plus două sute cincizeci fac patru mii două sute cincizeci de grame.', rau: 'Întâi, patru kilograme au patru mii de grame. Apoi adunăm două sute cincizeci: patru mii două sute cincizeci de grame.' }, s: { creta: ['4 kg 250 g = ? g'], cretaY: 160 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când cobor pe scară, înmulțesc. Când urc, împart.', s: { obiecte: scara(), creta: [] } },

  // Cântarul și problemele
  { cap: 3, c: 'B', poza: 'arata', t: 'Masa o aflăm cu balanța sau cu un cântar. Camioanele se cântăresc pe un cântar uriaș, numit basculă. Bascula arată acum douăsprezece mii patru sute de kilograme.', s: { obiecte: [ob('cam', '🚛', 'pe basculă', 312, 110, 110), ecran('ec', '12 400 kg')] } },
  { c: 'B', poza: 'arata', t: 'Câte tone sunt? Douăsprezece mii de kilograme fac douăsprezece tone, iar patru sute de kilograme rămân. Camionul are douăsprezece tone și patru sute de kilograme.', s: { obiecte: [ob('cam', '🚛', 'pe basculă', 312, 80, 90), ecran('ec', '12 400 kg', 312, 180)], creta: ['12 400 kg = 12 000 kg + 400 kg', '!12 400 kg = 12 t 400 kg'], cretaY: 260 } },
  { c: 'B', q: { text: '2 t ? 1 900 kg', rostit: 'Două tone și o mie nouă sute de kilograme. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Bravo! Două tone au două mii de kilograme, iar două mii este mai mult decât o mie nouă sute.', rau: 'Aducem la aceeași unitate: două tone au două mii de kilograme. Două mii este mai mare decât o mie nouă sute, deci punem semnul mai mare.' }, s: { obiecte: [], creta: ['2 t ? 1 900 kg'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă. Un camion poate duce cel mult cinci tone. În el se încarcă patruzeci de saci a câte o sută de kilograme. Poate pleca la drum?', s: { obiecte: [ob('cam', '🚛', 'cel mult 5 t', 180, 140, 100), ob('sac', '🌾', '40 de saci × 100 kg', 444, 140, 90)], creta: ['40 × 100 kg = ?'], cretaY: 280 } },
  { c: 'B', q: { text: '40 × 100 kg = ?', rostit: 'Patruzeci de saci a câte o sută de kilograme. Câte kilograme au împreună?', var: ['4 000 kg', '400 kg', '40 000 kg'], corect: '4 000 kg', bine: 'Corect! Patruzeci ori o sută fac patru mii de kilograme, adică patru tone.', rau: 'Înmulțim patruzeci cu o sută: adăugăm două zerouri și obținem patru mii de kilograme, adică patru tone.' } },
  { c: 'C', poza: 'bucuros', t: 'Patru tone sunt mai puțin decât cinci tone. Camionul poate pleca!', s: { creta: ['40 × 100 kg = 4 000 kg = 4 t', '4 t < 5 t ✔'] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unitățile de masă și regula transformărilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Unități de masă', randuri: ['Kilogramul este unitatea principală pentru masă.', 'O tonă = 10 chintale = 1 000 de kilograme.', 'Un chintal = 100 de kilograme. Un kilogram = 1 000 de grame.', 'Spre o unitate mai mică înmulțim, spre una mai mare împărțim.', 'Comparăm masele doar în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O tonă are o mie de kilograme, un chintal are o sută de kilograme, iar un kilogram are o mie de grame. Spre o unitate mai mică înmulțești, spre una mai mare împarți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('7 t = ? kg', 'Câte kilograme au șapte tone?', '7 000 kg', ['700 kg', '70 kg']),
    e('9 q = ? kg', 'Câte kilograme au nouă chintale?', '900 kg', ['9 000 kg', '90 kg'], 'Un chintal are o sută de kilograme. Înmulțește cu o sută.'),
    e('5 000 g = ? kg', 'Câte kilograme sunt cinci mii de grame?', 5, [50, 500], 'Urci de la grame la kilograme: împarte la o mie.'),
    e('3 kg 80 g = ? g', 'Trei kilograme și optzeci de grame. Câte grame sunt în total?', '3 080 g', ['3 800 g', '380 g'], 'Trei kilograme au trei mii de grame. Adună optzeci de grame și ai grijă la zeroul de la sute.'),
    e('6 t ? 5 980 kg', 'Șase tone și cinci mii nouă sute optzeci de kilograme. Ce semn punem între ele?', '>', ['<', '='], 'Adu întâi tonele la kilograme: șase tone au șase mii de kilograme.'),
    e('🚜 O remorcă duce 2 t de porumb. Câte kilograme duc 3 remorci?', 'O remorcă duce două tone de porumb. Câte kilograme duc trei remorci?', '6 000 kg', ['600 kg', '5 000 kg'], 'Trei remorci duc de trei ori câte două tone, adică șase tone. Transformă tonele în kilograme.'),
  ];
}
