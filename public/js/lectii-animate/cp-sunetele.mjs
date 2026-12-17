// Matematică și explorarea mediului, clasa pregătitoare: Unde și vibrații – producerea sunetelor; jucării muzicale; relația vibrație–sunet. Profesor: Labo.
// Sunetele sunt în /audio/sunete/ (instrumente/toba, jucarii/clopotel, jucarii/xilofon).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sunetele', titlu: 'Cum se produc sunetele', icon: '🔔', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-sunetele'] };
export const CAPITOLE = ['Pornim', 'Toba', 'Jucării muzicale', 'Vibrația', 'Regula'];

const VAR = ['clopoțelul', 'toba', 'xilofonul'];
const unul = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 130 }];
// xilofonul: plăcuțe colorate, tot mai scurte
const XILOFON = ['🟥', '🟧', '🟨', '🟩', '🟦', '🟪'].map((e, i) => ({ k: `x${i}`, e, x: 182 + i * 52, y: 150, m: 62 - i * 6 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim cum se produc sunetele.' },
  { c: 'C', poza: 'gandeste', t: 'Sunetele vin din urechi?' },
  { c: 'B', poza: 'arata', t: 'Le auzim cu urechile, dar ele se nasc atunci când ceva vibrează, adică tremură foarte repede, înainte și înapoi.', s: { obiecte: unul('👂') } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când lovim pielea tobei, ea vibrează și se aude sunetul. Ascultă!', sunet: 'instrumente/toba.mp3', s: { obiecte: unul('🥁', 'toba') } },
  { c: 'B', poza: 'arata', t: 'Dacă punem boabe de orez pe tobă și o lovim, boabele sar în sus: asta arată că pielea tobei vibrează!', s: { obiecte: [{ k: 'd', e: '🥁', l: 'toba', x: 312, y: 170, m: 130 }, { k: 'o1', e: '🍚', x: 270, y: 70, m: 34 }, { k: 'o2', e: '🍚', x: 350, y: 55, m: 34 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Clopoțelul vibrează când îl scuturăm. Ascultă!', sunet: 'jucarii/clopotel.mp3', s: { obiecte: unul('🔔', 'clopoțelul') } },
  { c: 'B', poza: 'arata', t: 'Xilofonul are plăcuțe colorate. Le lovim cu un ciocănel și ele vibrează: plăcuțele lungi sună gros, cele scurte sună subțire. Ascultă!', sunet: 'jucarii/xilofon.mp3', s: { obiecte: [...XILOFON, { k: 'w', w: 'xilofonul', box: true, m: 24, x: 312, y: 260, bg: '#fde68a' }] } },
  { c: 'B', q: { text: '🔊 Ce jucărie ai auzit?', rostit: 'Ascultă! Ce jucărie ai auzit?', sunet: 'jucarii/clopotel.mp3', var: VAR, corect: 'clopoțelul', bine: 'Bravo! A fost clopoțelul: cling, cling!', rau: 'A fost clopoțelul, cu sunetul lui subțire și clar.' }, s: { obiecte: unul('👂') } },
  { c: 'B', q: { text: '🔊 Și acum?', rostit: 'Ascultă din nou! Ce ai auzit acum?', sunet: 'jucarii/xilofon.mp3', var: VAR, corect: 'xilofonul', bine: 'Corect! Au fost plăcuțele xilofonului, una după alta.', rau: 'A fost xilofonul: note diferite, una după alta.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pune ușor mâna pe gât și spune lung: aaa! Simți cum tremură? Când vorbim, corzile vocale din gât vibrează.', s: { obiecte: unul('🗣️') } },
  { c: 'C', poza: 'bucuros', t: 'Aaa! Simt cum îmi vibrează gâtul!' },
  { c: 'B', q: { text: 'Ce se întâmplă cu un lucru care produce un sunet?', var: ['vibrează', 'se topește', 'doarme'], corect: 'vibrează', bine: 'Bravo! Sunetul se naște din vibrație.', rau: 'Orice sunet se naște când ceva vibrează.' } },
  { c: 'B', q: { text: 'Punem mâna pe clopoțelul care sună. Sunetul:', rostit: 'Punem mâna pe clopoțelul care sună. Ce se întâmplă cu sunetul?', var: ['se oprește', 'devine mai tare'], corect: 'se oprește', bine: 'Corect! Mâna oprește vibrația, iar sunetul se oprește.', rau: 'Fără vibrație nu mai e sunet: sunetul se oprește.' }, s: { obiecte: unul('🔔') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetul se naște când ceva vibrează. Când oprim vibrația, se oprește și sunetul.', s: { obiecte: [], card: { titlu: '⭐ Sunetele', randuri: ['Sunetul se naște din vibrație.', '🥁 toba, 🔔 clopoțelul, xilofonul', 'Oprim vibrația → se oprește sunetul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, extra = {}) => ({ q, var: [corect, ...alte], corect, ajutor: 'Sunetul apare când ceva vibrează. Îl auzim cu urechile.', ...extra });
  return [
    e('Ce face pielea tobei când o lovim?', 'vibrează', ['se rupe', 'îngheață']),
    e('Cu ce auzim sunetele?', 'cu urechile', ['cu ochii', 'cu nasul']),
    e('🔊 Ce ai auzit?', 'toba', ['clopoțelul', 'xilofonul'], { sunet: 'instrumente/toba.mp3', rostit: 'Ascultă! Ce ai auzit?' }),
    e('Cu ce lovim plăcuțele xilofonului?', 'cu un ciocănel', ['cu o pernă', 'cu o frunză']),
    e('Ce vibrează în gât când vorbim?', 'corzile vocale', ['genunchii', 'unghiile']),
    e('Oprim cu mâna vibrația unui clopoțel. Sunetul:', 'se oprește', ['devine mai tare']),
  ];
}
