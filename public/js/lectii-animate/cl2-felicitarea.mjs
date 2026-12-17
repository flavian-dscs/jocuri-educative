// Comunicare în limba română, clasa a II-a: Felicitarea – adresarea, urarea potrivită sărbătorii, încheierea,
// semnătura; felicitarea către un adult (forma politicoasă) și urarea în versuri. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-felicitarea', titlu: 'Felicitarea', icon: '💌', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-felicitarea'] };
export const CAPITOLE = ['Pornim', 'Părțile felicitării', 'Urări potrivite', 'Încearcă tu', 'Regula'];

// felicitarea de pe tablă: desenul în stânga, rândurile în dreapta
const felicitare = (desen, randuri, lumina = [], bg = '#fce7f3') => [
  { k: 'des', e: desen, x: 80, y: 200, m: 90 },
  ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 60, { x: 370, m: 22, bg }, 70).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) })),
];
const BUNICA = ['Dragă bunico,', 'La mulți ani! Îți doresc multă', 'sănătate și zile senine!', 'Te iubesc mult!', 'Nepoata ta, Irina'];
const INVATATOARE = ['Stimată doamnă învățătoare,', 'Vă doresc un Crăciun fericit', 'și un An Nou cu bucurii!', 'Cu respect,', 'Andrei'];
const VERSURI = ['Brăduțul e împodobit,', 'Vă doresc Crăciun fericit!'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Se apropie sărbătorile, așa că azi scriem felicitări. Știi deja că prin felicitare transmitem urări.', s: { obiecte: rand([['br', '🎄', ''], ['tort', '🎂', ''], ['ou', '🥚', ''], ['fl', '💐', '']], 170, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să-i fac una bunicii, de ziua ei!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Foarte bine! Uite felicitarea Irinei pentru bunica ei. Începe cu formula de adresare: Dragă bunico, urmată de virgulă.', s: { obiecte: felicitare('🎂', BUNICA, 0) } },
  { c: 'B', poza: 'arata', t: 'Urmează urarea. Spunem ce îi dorim: sănătate, bucurie, zile senine.', s: { obiecte: felicitare('🎂', BUNICA, [1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Apoi formula de încheiere, Te iubesc mult, și semnătura. Irina scrie și cine este: nepoata ta.', s: { obiecte: felicitare('🎂', BUNICA, [3, 4]) } },
  { c: 'B', q: { text: 'Ce parte a felicitării este La mulți ani?', rostit: null, var: ['urarea', 'semnătura', 'adresarea'], corect: 'urarea', bine: 'Bravo! La mulți ani este urarea.', rau: 'La mulți ani este o urare. Ea stă în mijlocul felicitării.' } },
  { c: 'B', poza: 'arata', t: 'Când scriem unui adult pe care îl respectăm, folosim forma politicoasă. Stimată doamnă învățătoare. Vă doresc. Cu respect.', s: { obiecte: felicitare('🎄', INVATATOARE, [0, 1, 3], '#e0f2fe') } },
  { c: 'B', q: { text: 'Cum începe felicitarea pentru doamna directoare?', rostit: null, var: ['Stimată doamnă directoare,', 'Salut, directoare!', 'Hei, doamnă!'], corect: 'Stimată doamnă directoare,', bine: 'Corect! Este o adresare politicoasă, potrivită unui adult.', rau: 'Unui adult îi scriem politicos: Stimată doamnă directoare.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare sărbătoare are urarea ei. De Crăciun: Crăciun fericit! De Anul Nou: La mulți ani! De Paște: Paște fericit! De ziua cuiva: La mulți ani!', s: { obiecte: rand([['br', '🎄', 'Crăciun'], ['an', '🎆', 'Anul Nou'], ['ou', '🥚', 'Paște'], ['tort', '🎂', 'ziua cuiva']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Și desenul trebuie să se potrivească: brad de Crăciun, ou încondeiat de Paște, flori de Ziua Mamei.' },
  { c: 'B', q: { text: 'Ce urare scriem de Paște?', rostit: null, var: ['Paște fericit!', 'Crăciun fericit!', 'Noapte bună!'], corect: 'Paște fericit!', bine: 'Bravo! De Paște urăm Paște fericit!', rau: 'De Paște urăm: Paște fericit!' }, s: { obiecte: [{ k: 'ou', e: '🥚', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce desen se potrivește pe o felicitare de 8 Martie?', rostit: 'Ce desen se potrivește pe o felicitare de opt martie?', var: ['un buchet de flori', 'un om de zăpadă', 'un brad'], corect: 'un buchet de flori', bine: 'Perfect! Pe opt martie e primăvară, iar florile se potrivesc.', rau: 'Pe opt martie e primăvară. Se potrivește un buchet de flori.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O felicitare poate avea și o urare în versuri. Uite una scrisă de mine: Brăduțul e împodobit, vă doresc Crăciun fericit!', s: { obiecte: felicitare('🎄', VERSURI, [0, 1], '#bbf7d0') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să inventez și eu versuri pentru bunica?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Caută două cuvinte care sună la fel la sfârșit, ca împodobit și fericit. Apoi scrie felicitarea, desenează și dăruiește-o!' },
  { c: 'B', q: { text: 'Ce lipsește? Dragă mamă, La mulți ani! Cu drag,', rostit: 'Ce lipsește din această felicitare: Dragă mamă, la mulți ani, cu drag.', var: ['semnătura', 'urarea', 'adresarea'], corect: 'semnătura', bine: 'Corect! Lipsește numele celui care a scris felicitarea.', rau: 'Are adresarea, urarea și încheierea. Lipsește semnătura.' }, s: { obiecte: felicitare('💐', ['Dragă mamă,', 'La mulți ani!', 'Cu drag,', '…?'], 3) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o felicitare.', s: { obiecte: [], card: { titlu: '⭐ Felicitarea', randuri: ['Adresarea: Dragă bunico, sau Stimată doamnă,', 'Urarea potrivită sărbătorii.', 'Încheierea, semnătura și un desen potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Felicitarea are adresare, urare, încheiere, semnătură și un desen potrivit.' });
  return [
    e('Ce urare scriem de Crăciun?', null, 'Crăciun fericit!', ['Paște fericit!', 'Poftă bună!']),
    e('Ce urare scriem de ziua unui prieten?', null, 'La mulți ani!', ['Drum bun!', 'Somn ușor!']),
    e('Cum încheiem felicitarea pentru doamna învățătoare?', null, 'Cu respect,', ['Pa, pa!', 'Te pup!']),
    e('Ce desen punem pe o felicitare de Paște?', null, 'un ou încondeiat', ['un brad', 'o umbrelă']),
    e('Ce scriem la sfârșitul felicitării?', null, 'semnătura', ['titlul', 'adresarea']),
    e('Care cuvânt sună la fel cu „fericit”?', 'Care cuvânt sună la fel, la sfârșit, cu fericit?', 'împodobit', ['frumos', 'brad']),
  ];
}
