// Comunicare în limba română, clasa I: rugămintea (te rog / vă rog), cererea (aș vrea, îmi dați voie?)
// și exprimarea părerii (eu cred că…, pentru că…). Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-rugamintea-parerea', titlu: 'Te rog, aș vrea, eu cred că…', icon: '💬', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-rugamintea-cererea-parerea'] };
export const CAPITOLE = ['Pornim', 'Rugămintea', 'Cererea', 'Părerea', 'Regula'];

const scena = (e, w, m = 28) => [{ k: 'em', e, x: 312, y: 130, m: 110 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const CUVINTE = randCuv([['c1', 'Vă rog'], ['c2', 'Aș vrea'], ['c3', 'Îmi dați voie?'], ['c4', 'Eu cred că']], 200, { m: 22 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Cunoști deja cuvântul fermecat te rog. Azi învățăm să cerem ceva frumos și să spunem ce credem.' },
  { c: 'C', poza: 'gandeste', t: 'Adică nu ajunge doar te rog?' },
  { c: 'B', poza: 'bucuros', t: 'Te rog este începutul! Azi adăugăm cuvinte noi: vă rog, aș vrea, îmi dați voie și eu cred că.', s: { obiecte: CUVINTE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rugămintea: îl rugăm pe cineva să facă ceva pentru noi. Unui coleg îi spunem: Te rog, ajută-mă să duc cutia!', s: { obiecte: scena('📦', 'Te rog, ajută-mă!') } },
  { c: 'B', poza: 'arata', t: 'Celor mari le spunem vă rog: Doamna învățătoare, vă rog, puteți să-mi explicați încă o dată?', s: { obiecte: scena('👩‍🏫', 'Vă rog, puteți…?') } },
  { c: 'B', q: { text: 'Ceri ajutorul doamnei învățătoare. Ce spui?', var: ['Vă rog, mă ajutați?', 'Ajută-mă!', 'Hei, vino aici!'], corect: 'Vă rog, mă ajutați?', bine: 'Bravo! Celor mari le spunem vă rog.', rau: 'Celor mari le vorbim cu vă rog: Vă rog, mă ajutați?' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cererea: spunem ce ne-ar plăcea să primim. Sună mai frumos cu aș vrea: Aș vrea o felie de pâine, vă rog.', s: { obiecte: scena('🍞', 'Aș vrea…, vă rog.') } },
  { c: 'B', poza: 'arata', t: 'Când vrem să facem ceva, cerem voie: Îmi dați voie să ies afară? Pot să iau o carte, vă rog?', s: { obiecte: scena('🚪', 'Îmi dați voie…?') } },
  { c: 'C', poza: 'bucuros', t: 'Mamă, îmi dai voie să mă joc în curte după ce îmi fac temele?', s: { obiecte: scena('⚽', 'Îmi dai voie…?') } },
  { c: 'B', q: { text: 'Vrei să bei apă în timpul orei. Cum ceri?', var: ['Pot să beau apă?', 'Vreau apă, gata!', 'Beau și gata.'], corect: 'Pot să beau apă?', bine: 'Corect! Cerem voie politicos.', rau: 'În timpul orei cerem voie: Pot să beau apă, vă rog?' }, s: { obiecte: scena('🥤', 'Pot să…?') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Părerea este ce credem noi despre ceva. O începem cu: Eu cred că… sau Mie mi se pare că… Apoi spunem de ce, cu pentru că.', s: { obiecte: randCuv([['c4', 'Eu cred că…'], ['pc', 'pentru că…']], 200, { m: 30 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu cred că iarna este cel mai frumos anotimp, pentru că putem face oameni de zăpadă.', s: { obiecte: [{ k: 'em', e: '⛄', x: 312, y: 130, m: 110 }, ...randCuv([['c4', 'Eu cred că…'], ['pc', 'pentru că…']], 290, { m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'Nu toți credem la fel, și e în regulă. Ascultăm părerea colegului, apoi spunem politicos: Eu am altă părere, pentru că…', s: { obiecte: [{ k: 'em', e: '🧒💬👧', x: 312, y: 130, m: 90 }, { k: 'fr', w: 'Eu am altă părere.', box: true, m: 28, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Cum începi să spui ce crezi?', var: ['Eu cred că...', 'Dă-mi repede...', 'La revedere...'], corect: 'Eu cred că...', bine: 'Bravo! Părerea începe cu: Eu cred că.', rau: 'Părerea o începem cu: Eu cred că, și spunem de ce.' } },
  { c: 'B', q: { text: 'Colegul spune: Îmi plac merele. Ție îți plac perele. Ce spui?', var: ['Eu prefer perele.', 'Merele sunt urâte!', 'Nu știi nimic!'], corect: 'Eu prefer perele.', bine: 'Perfect! Ți-ai spus părerea fără să-l superi pe coleg.', rau: 'Ne spunem părerea politicos, fără să râdem de a celuilalt: Eu prefer perele.' }, s: { obiecte: [{ k: 'em', e: '🍎', x: 200, y: 160, m: 110 }, { k: 'fr', e: '🍐', x: 424, y: 160, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cerem frumos și cum spunem ce credem.', s: { obiecte: [], card: { titlu: '⭐ Cerem frumos, spunem ce credem', randuri: ['Rugămintea: Te rog… / Vă rog…', 'Cererea: Aș vrea… / Îmi dați voie…?', 'Părerea: Eu cred că…, pentru că…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cerem cu te rog sau vă rog, iar părerea o spunem cu eu cred că.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum ceri ceva unei vânzătoare?', null, 'Aș vrea, vă rog…', ['Dă-mi imediat!', 'Vreau și gata!']),
    e('Ce cuvinte arată o cerere frumoasă?', null, 'Aș vrea', ['Dă-mi', 'Vreau acum']),
    e('Vrei să ieși din clasă. Ce spui?', null, 'Îmi dați voie?', ['Plec acum.', 'Gata, ies!']),
    e('Cum începe o părere?', null, 'Eu cred că', ['Te rog', 'La revedere']),
    e('Ce cuvinte spun de ce credem așa?', null, 'pentru că', ['te rog', 'bună ziua'], 'Motivul îl spunem cu pentru că.'),
    e('Colegul are altă părere. Ce faci?', null, 'îl ascult', ['râd de el', 'mă cert']),
  ];
}
