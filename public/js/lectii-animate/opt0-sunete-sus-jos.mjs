// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Sunete sus, sunete jos: înălțimea. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-sus-jos', titlu: 'Sunete sus, sunete jos: înălțimea', icon: '🪜', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-sus-si-jos'] };
export const CAPITOLE = ['Pornim', 'Sus și jos', 'Le așezăm', 'Scara sunetelor', 'Regula'];

const LINIE = { k: 'linie', box: true, w: '— — — — — — — — —', bg: 'transparent', c: '#cfd8dc', x: 312, y: 170, m: 24 };
const sus = (k, e, l, x = 200) => ({ k, e, l, x, y: 70, m: 80 });
const jos = (k, e, l, x = 424) => ({ k, e, l, x, y: 270, m: 80 });
const PASARE = sus('pasare', '🐦', 'cip-cip');
const URS = jos('urs', '🐻', 'mor-mor');
const treapta = (k, x, y, l) => ({ k, box: true, w: '🎵', bg: '#fff3e0', l, x, y, m: 34 });
const SCARA = [treapta('t1', 150, 290, 'jos'), treapta('t2', 260, 230), treapta('t3', 370, 170), treapta('t4', 480, 110, 'sus')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm că sunetele pot fi sus sau jos.', s: { obiecte: [{ k: 'note', e: '🎶', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Sunetele stau pe raft, sus și jos?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar! Unele sunete sunt subțiri, ca un fir. Le spunem sunete înalte, de sus. Altele sunt groase. Le spunem sunete joase, de jos.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Păsărica ciripește subțire: cip-cip. Este un sunet înalt, de sus.', s: { obiecte: [LINIE, PASARE] } },
  { c: 'B', poza: 'arata', t: 'Ursul mormăie gros: mor-mor. Este un sunet jos.', s: { obiecte: [LINIE, PASARE, URS] } },
  { c: 'B', q: { text: 'Ciripitul păsării este un sunet...', var: ['înalt, de sus', 'jos, gros'], corect: 'înalt, de sus', bine: 'Corect! Cip-cip e subțire, deci sus.', rau: 'Cip-cip este un sunet subțire. Îl așezăm sus.' }, s: { obiecte: [LINIE, { ...PASARE, lumina: true }, URS] } },
  { c: 'B', q: { text: 'Mormăitul ursului este un sunet...', var: ['jos, gros', 'înalt, subțire'], corect: 'jos, gros', bine: 'Bravo! Mor-mor e gros, deci jos.', rau: 'Mor-mor este un sunet gros. Îl așezăm jos.' }, s: { obiecte: [LINIE, PASARE, { ...URS, lumina: true }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe tablă, sunetele înalte le desenăm sus, iar pe cele joase le desenăm jos.', s: { obiecte: [LINIE, sus('clopotel', '🔔', 'cling', 150), sus('soricel', '🐭', 'chiț', 312), jos('toba', '🥁', 'bum', 220), jos('vaca', '🐮', 'muuu', 420)] } },
  { c: 'C', poza: 'bucuros', t: 'Clopoțelul și șoricelul sunt sus. Toba mare și vaca sunt jos!' },
  { c: 'B', q: { text: 'Unde așezăm clinchetul clopoțelului?', var: ['sus', 'jos'], corect: 'sus', bine: 'Corect! Clopoțelul sună subțire, sus.', rau: 'Clopoțelul sună subțire. Îl așezăm sus.' }, s: { obiecte: [LINIE, { ...sus('clopotel', '🔔', 'cling', 312), lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Joc cu mâinile! Când auzi un sunet înalt, ridici mâinile sus. Când auzi un sunet jos, le cobori spre genunchi.', s: { obiecte: [{ k: 'maini', e: '🙌', l: 'sus', x: 200, y: 90, m: 90 }, { k: 'jos', e: '👇', l: 'jos', x: 424, y: 260, m: 90 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Sunetele pot urca, ca pe o scară. Cântă cu mine: la, la, la, la! Fiecare la e puțin mai sus.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Acum coborâm scara: la, la, la, la! Vocea merge în jos.', s: { obiecte: SCARA.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', q: { text: 'Când vocea urcă pe scară, sunetele merg...', var: ['în sus', 'în jos'], corect: 'în sus', bine: 'Bravo! Pe scară, vocea urcă în sus.', rau: 'Când urcăm scara, sunetele merg în sus.' }, s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci sunetul gros al tobei ar sta pe prima treaptă, jos.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acasă, cântă un la subțire și un la gros. Arată cu mâna unde stă fiecare.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetul subțire e sus, sunetul gros e jos. Așa ne arată mâna și tabla.', s: { obiecte: [], card: { titlu: '⭐ Sus și jos', randuri: ['Subțire – sus 🐦', 'Gros – jos 🐻', 'Mâinile arată unde e sunetul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunetul subțire este înalt, îl punem sus. Sunetul gros este jos.' });
  return [
    e('🐦 Ciripitul păsării este...', 'Ciripitul păsării este...', 'sus', ['jos', 'nicăieri']),
    e('🐻 Mormăitul ursului este...', 'Mormăitul ursului este...', 'jos', ['sus', 'nicăieri']),
    e('🐭 Chițăitul șoricelului este...', 'Chițăitul șoricelului este...', 'sus', ['jos', 'nicăieri']),
    e('🥁 Toba mare sună...', 'Toba mare sună...', 'gros, jos', ['subțire, sus', 'deloc']),
    e('Un sunet subțire îl desenăm...', null, 'sus', ['jos', 'pe podea']),
    e('Un sunet gros îl desenăm...', null, 'jos', ['sus', 'pe tavan']),
    e('🙌 Ridic mâinile când aud un sunet...', 'Ridic mâinile când aud un sunet...', 'înalt', ['jos', 'gros']),
    e('Când urcăm scara sunetelor, vocea merge...', null, 'în sus', ['în jos', 'înapoi']),
  ];
}
