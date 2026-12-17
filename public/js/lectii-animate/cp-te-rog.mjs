// Comunicare în limba română, clasa pregătitoare: Te rog și mulțumesc (rugămintea, scuzele, urarea, invitația). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-te-rog', titlu: 'Te rog și mulțumesc: cuvintele fermecate', icon: '🙏', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-te-rog-multumesc'] };
export const CAPITOLE = ['Pornim', 'Te rog, mulțumesc', 'Scuze și urări', 'Regula'];

const scena = (e, w) => [{ k: 'd', e, x: 312, y: 120, m: 120 }, { k: 'w', w, box: true, m: 28, x: 312, y: 280 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm cuvintele fermecate: te rog, mulțumesc și iartă-mă.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvinte fermecate? Fac magie?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fac magie în prietenie! Când cerem ceva, spunem: te rog. Dă-mi, te rog, creionul!', s: { obiecte: scena('✏️', 'Dă-mi, te rog, creionul!') } },
  { c: 'B', poza: 'arata', t: 'Când primim ceva, spunem: mulțumesc! Iar celălalt răspunde: cu plăcere!', s: { obiecte: [{ k: 'd', e: '🎁', x: 312, y: 120, m: 110 }, { k: 'w', w: 'Mulțumesc! — Cu plăcere!', box: true, m: 28, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Vrei guma colegului. Cum o ceri?', var: ['Dă-mi, te rog, guma!', 'Dă-mi guma!', 'Guma e a mea!'], corect: 'Dă-mi, te rog, guma!', bine: 'Bravo! Cu te rog, rugămintea e politicoasă.', rau: 'Cerem frumos: Dă-mi, te rog, guma!' }, s: { obiecte: [{ k: 'd', e: '🧽', x: 312, y: 140, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când greșim, ne cerem scuze: Iartă-mă! sau: Îmi pare rău!', s: { obiecte: scena('😔', 'Iartă-mă! Îmi pare rău!') } },
  { c: 'B', poza: 'arata', t: 'Și facem urări: La mulți ani! de ziua cuiva, și Poftă bună! la masă.', s: { obiecte: [{ k: 'tort', e: '🎂', x: 190, y: 120, m: 110 }, { k: 'w1', w: 'La mulți ani!', box: true, m: 26, x: 190, y: 270 }, { k: 'supa', e: '🍲', x: 434, y: 120, m: 110 }, { k: 'w2', w: 'Poftă bună!', box: true, m: 26, x: 434, y: 270 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum îmi invit prietenii la ziua mea?' },
  { c: 'B', poza: 'bucuros', t: 'Spui așa: Te invit la ziua mea! Vii, te rog?', s: { obiecte: scena('🎉', 'Te invit la ziua mea!') } },
  { c: 'B', q: { text: '🎂 E ziua prietenei tale. Ce îi spui?', rostit: 'Este ziua prietenei tale. Ce îi spui?', var: ['La mulți ani!', 'Poftă bună!', 'Noapte bună!'], corect: 'La mulți ani!', bine: 'Corect! De ziua ei îi urăm: La mulți ani!', rau: 'De ziua cuiva spunem: La mulți ani!' }, s: { obiecte: [{ k: 'd', e: '🎂', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: 'Ai călcat din greșeală pe piciorul colegului. Ce spui?', var: ['Iartă-mă!', 'Mulțumesc!', 'La mulți ani!'], corect: 'Iartă-mă!', bine: 'Perfect! Când greșim, ne cerem scuze.', rau: 'Când greșim, spunem: Iartă-mă!' }, s: { obiecte: [{ k: 'd', e: '🦶', x: 312, y: 140, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cuvintele fermecate și folosește-le în fiecare zi!', s: { obiecte: [], card: { titlu: '⭐ Cuvintele fermecate', randuri: ['Cerem: te rog!', 'Primim: mulțumesc!', 'Greșim: iartă-mă! Îmi pare rău!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cerem: te rog. Primim: mulțumesc. Greșim: iartă-mă. De ziua cuiva: La mulți ani!' });
  return [
    e('🎁 Primești un cadou. Spui:', 'Primești un cadou. Ce spui?', 'Mulțumesc!', ['Iartă-mă!', 'Te rog!']),
    e('🥛 Vrei apă. Spui:', 'Vrei apă. Cum ceri?', 'Îmi dai, te rog, apă?', ['Dă apă!', 'Apă!']),
    e('🍽️ La masă spunem:', 'Ce spunem la masă?', 'Poftă bună!', ['La mulți ani!', 'La revedere!']),
    e('🙏 Ți se spune „mulțumesc”. Răspunzi:', 'Cineva îți spune mulțumesc. Ce răspunzi?', 'Cu plăcere!', ['Te rog!', 'Iartă-mă!']),
    e('📓 Ai vărsat suc pe caietul colegului:', 'Ai vărsat suc pe caietul colegului. Ce spui?', 'Îmi pare rău!', ['Poftă bună!', 'Mulțumesc!']),
  ];
}
