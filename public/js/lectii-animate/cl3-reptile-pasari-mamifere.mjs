// Științe ale naturii, clasa a III-a: Grupele de animale (II) – reptile (piele uscată cu solzi, ouă cu coajă pe uscat, se încălzesc la soare), păsări (pene, cioc, aripi, ouă clocite), mamifere (păr sau blană, pui vii hrăniți cu lapte; delfinul, liliacul, omul). Tabelul celor șase grupe. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-reptile-pasari-mamifere', titlu: 'Grupele de animale: reptile, păsări, mamifere', icon: '🦎', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-grupe-animale-reptile-pasari-mamifere'] };
export const CAPITOLE = ['Pornim', 'Reptilele', 'Păsările', 'Mamiferele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const fisa = (k, e, rand3, bg) => [
  { k: `${k}e`, e, x: 170, y: 170, m: 160 },
  ...rand3.map((w, i) => et(`${k}${i}`, w, 460, 90 + i * 80, bg)),
];
const REPTILA = fisa('r', '🦎', ['piele uscată, cu solzi', 'ouă cu coajă, pe uscat', 'se încălzește la soare'], '#d9f99d');
const PASARE = fisa('p', '🐦', ['corp acoperit cu pene', 'cioc, două aripi', 'ouă clocite în cuib'], '#bfdbfe');
const MAMIFER = fisa('m', '🐄', ['păr sau blană', 'nasc pui vii', 'îi hrănesc cu lapte'], '#fecdd3');
// tabelul celor șase grupe: grupa și semnul ei principal
const XS = [160, 460];
const TABEL = [
  et('h1', 'grupa', XS[0], 40, '#e5e7eb'), et('h2', 'semnul principal', XS[1], 40, '#e5e7eb'),
  ...[['insectele', '6 picioare, 2 antene'], ['peștii', 'solzi, branhii, înotătoare'], ['amfibienii', 'piele umedă, fără solzi'], ['reptilele', 'piele uscată, cu solzi'], ['păsările', 'pene și cioc'], ['mamiferele', 'blană, pui hrăniți cu lapte']]
    .flatMap(([g, s], i) => [et(`t${i}a`, g, XS[0], 95 + i * 52, '#fde68a', 20), et(`t${i}b`, s, XS[1], 95 + i * 52, '#ffffff', 20)]),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai cunoscut insectele, peștii și amfibienii. Azi continuăm cu alte trei grupe de vertebrate: reptilele, păsările și mamiferele.' },
  { c: 'C', poza: 'gandeste', t: 'Mamiferele sunt cele cu blană, nu? Dar celelalte?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Reptilele au pielea uscată, acoperită cu solzi sau cu plăci tari. Șopârla, șarpele, țestoasa și crocodilul sunt reptile. Multe se târăsc sau au picioare scurte, așezate lateral.', s: { obiecte: REPTILA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Reptilele depun ouă cu coajă pe uscat, nu în apă, ca amfibienii. Corpul lor nu își face singur căldura. De aceea dimineața șopârla stă la soare, iar iarna reptilele se ascund și amorțesc.', s: { obiecte: REPTILA } },
  { c: 'B', q: { text: 'De ce stă șopârla la soare dimineața?', var: ['ca să se încălzească', 'ca să-și ude pielea', 'ca să clocească'], corect: 'ca să se încălzească', bine: 'Bravo! Corpul reptilei ia căldura din jur, de la soare.', rau: 'Reptilele nu își fac singure căldura. Șopârla se încălzește la soare.' }, s: { obiecte: [{ k: 'so', e: '☀️', x: 470, y: 70, m: 70 }, { k: 're', e: '🦎', x: 260, y: 200, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Păsările sunt singurele animale cu pene. Au cioc fără dinți, două picioare și două aripi. Oasele lor sunt ușoare, goale pe dinăuntru, ca să poată zbura mai ușor.', s: { obiecte: PASARE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Păsările fac ouă cu coaja tare și le clocesc, adică le țin la căldură cu corpul lor, până ies puii. Ciocul arată ce mănâncă pasărea: vrabia are cioc scurt pentru semințe, barza are cioc lung pentru broaște și pești.', s: { obiecte: PASARE } },
  { c: 'C', poza: 'gandeste', t: 'Toate păsările zboară?' },
  { c: 'B', poza: 'arata', t: 'Nu toate. Struțul aleargă foarte repede, dar nu zboară. Pinguinul își folosește aripile ca pe niște vâsle și înoată. Totuși, au pene și cioc, deci sunt păsări.', s: { obiecte: [...rand([['z1', '🐧', 'pinguinul înoată'], ['z3', '🦅', 'vulturul zboară']], 130, { m: 90 }), { k: 'z2', w: 'struțul: aleargă, nu zboară', box: true, bg: '#fde68a', m: 22, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ce au numai păsările?', var: ['pene', 'solzi', 'blană'], corect: 'pene', bine: 'Corect! Penele sunt semnul sigur că un animal este pasăre.', rau: 'Solzi au peștii și reptilele, blană au mamiferele. Numai păsările au pene.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mamiferele au corpul acoperit cu păr sau cu blană. Cele mai multe nasc pui vii, iar mama îi hrănește la început cu lapte. De aici vine numele lor: mamifere. Câinele, vaca, ursul și omul sunt mamifere.', s: { obiecte: MAMIFER } },
  { c: 'B', poza: 'arata', t: 'Unele mamifere ne pot păcăli. Delfinul și balena trăiesc în apă, dar respiră cu plămâni și își hrănesc puii cu lapte. Liliacul zboară, dar nu are pene: are blană și e tot mamifer.', s: { obiecte: rand([['u1', '🐬', 'delfinul'], ['u2', '🐋', 'balena'], ['u3', '🦇', 'liliacul']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'În ce grupă este delfinul?', var: ['mamifere', 'pești', 'amfibieni'], corect: 'mamifere', bine: 'Bravo! Delfinul respiră cu plămâni și își hrănește puiul cu lapte.', rau: 'Delfinul trăiește în apă, dar respiră cu plămâni și își alăptează puii: e mamifer.' } },
  { c: 'B', q: { text: 'Care animal este reptilă?', var: ['țestoasa', 'liliacul', 'broasca'], corect: 'țestoasa', bine: 'Corect! Țestoasa are plăci tari și depune ouă pe uscat.', rau: 'Liliacul e mamifer, broasca e amfibian. Țestoasa este reptilă.' } },
  { c: 'B', poza: 'arata', t: 'Acum avem toate cele șase grupe. Uită-te la tabel: pentru fiecare grupă e scris semnul după care o recunoști.', s: { obiecte: TABEL } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit la ce are pe corp: pene, solzi, blană sau piele umedă.' },
  { c: 'B', q: { text: 'Un animal are pielea uscată, cu solzi, și depune ouă pe uscat. Ce este?', var: ['reptilă', 'amfibian', 'pasăre'], corect: 'reptilă', bine: 'Perfect! Piele uscată cu solzi și ouă pe uscat: o reptilă.', rau: 'Amfibienii au pielea umedă, păsările au pene. Pielea uscată cu solzi e a reptilelor.' }, s: { obiecte: TABEL } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem reptilele, păsările și mamiferele.', s: { obiecte: [], card: { titlu: '⭐ Reptile, păsări, mamifere', randuri: ['Reptilele: piele uscată, cu solzi; ouă cu coajă, pe uscat.', 'Păsările: pene, cioc, aripi; își clocesc ouăle.', 'Mamiferele: păr sau blană; își hrănesc puii cu lapte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Reptilele au piele uscată cu solzi. Păsările au pene. Mamiferele au blană și își hrănesc puii cu lapte.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care animal este pasăre?', 'pinguinul', ['liliacul', 'delfinul']),
    e('Care animal este mamifer?', 'liliacul', ['vrabia', 'șopârla']),
    e('În ce grupă este șarpele?', 'reptile', ['amfibieni', 'pești']),
    e('Cu ce își hrănesc mamiferele puii mici?', 'cu lapte', ['cu semințe', 'cu insecte']),
    e('Ce înseamnă că pasărea clocește?', 'încălzește ouăle', ['face un cuib', 'zboară departe'], 'A cloci înseamnă a ține ouăle la căldură, până ies puii.'),
    e('În ce grupă este omul?', 'mamifere', ['reptile', 'păsări'], 'Omul are păr și își hrănește bebelușii cu lapte: e mamifer.'),
  ];
}
