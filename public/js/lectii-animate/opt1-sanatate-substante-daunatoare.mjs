// Educație pentru sănătate (opțional), clasa I: Substanțe care ne fac rău – le recunosc și le evit. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-substante-daunatoare', titlu: 'Substanțe care ne fac rău: le recunosc și le evit', icon: '⚠️', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-substante-daunatoare'] };
export const CAPITOLE = ['Pornim', 'Fumul și alcoolul', 'Medicamentele', 'Produse de curățenie', 'Regula'];

const PERICOL = { k: 'semn', w: '⚠ PERICOL', box: true, bg: '#fff', c: '#d32f2f', x: 312, y: 290, m: 30 };
const CURATENIE = rand([['detergent', '🧴', 'detergent'], ['inalbitor', '🧪', 'înălbitor'], ['spray', '🧽', 'soluție de curățat']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi aflăm care substanțe ne fac rău și cum ne ferim de ele.', s: { obiecte: [{ k: 'atentie', e: '⚠️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt substanțele dăunătoare?' },
  { c: 'B', poza: 'arata', t: 'Sunt lucruri care ne îmbolnăvesc dacă ajung în corpul nostru. Unele se respiră, altele se înghit, iar altele fac rău pielii sau ochilor.', s: { obiecte: rand([['nas', '👃', 'se respiră'], ['gura', '👄', 'se înghit'], ['mana', '✋', 'pe piele']], 160, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fumul de țigară face rău plămânilor, cu care respirăm. Face rău și celor care stau lângă fumător, mai ales copiilor.', s: { obiecte: [{ k: 'tigara', e: '🚬', x: 200, y: 160, m: 110, tai: true }, { k: 'plamani', e: '🫁', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'De aceea, dacă cineva fumează lângă tine, te îndepărtezi și ieși la aer curat. Poți să-l rogi politicos să nu fumeze lângă copii.', s: { obiecte: [{ k: 'tigara', e: '🚬', x: 150, y: 160, m: 90, tai: true }, { k: 'sageata', w: '➜', x: 312, y: 160, m: 60, c: '#fef9c3' }, { k: 'aer', e: '🌳', x: 474, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cineva fumează lângă tine. Ce faci?', var: ['mă îndepărtez, la aer curat', 'stau lângă el', 'încerc și eu'], corect: 'mă îndepărtez, la aer curat', bine: 'Corect! Ne ferim plămânii de fum.', rau: 'Fumul face rău și celor din jur. Ne îndepărtăm și ieșim la aer curat.' }, s: { obiecte: [{ k: 'tigara', e: '🚬', x: 312, y: 160, m: 110, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Băuturile cu alcool, cum sunt vinul sau berea, nu sunt pentru copii. Corpul copiilor este în creștere, iar alcoolul îi face rău.', s: { obiecte: rand([['vin', '🍷'], ['bere', '🍺']], 160, { m: 110, tai: true }) } },
  { c: 'B', q: { text: 'Sunt băuturile cu alcool pentru copii?', var: ['nu, nu sunt pentru copii', 'da, oricând'], corect: 'nu, nu sunt pentru copii', bine: 'Bravo! Alcoolul nu este pentru copii.', rau: 'Băuturile cu alcool fac rău corpului unui copil. Ele nu sunt pentru copii.' }, s: { obiecte: rand([['vin', '🍷'], ['bere', '🍺']], 160, { m: 110, tai: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Medicamentele ne ajută când suntem bolnavi. Dar numai când ni le dă medicul sau un părinte, cât trebuie.', s: { obiecte: [{ k: 'medic', e: '🩺', x: 200, y: 160, m: 110 }, { k: 'pastile', e: '💊', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Unele pastile seamănă cu bomboanele. Dar nu sunt bomboane! Dacă iei medicamente {singur}, îți pot face mult rău.', s: { obiecte: [{ k: 'pastile', e: '💊', x: 200, y: 160, m: 110 }, { k: 'diferit', w: '≠', x: 312, y: 160, m: 70, c: '#fef9c3' }, { k: 'bomboane', e: '🍬', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Găsești pe masă niște pastile colorate. Ce faci?', var: ['nu le iau și îi spun unui adult', 'le gust', 'le împart cu frații'], corect: 'nu le iau și îi spun unui adult', bine: 'Perfect! Medicamentele le dă doar un adult.', rau: 'Pastilele nu sunt bomboane. Nu le atingem și îi spunem unui adult.' }, s: { obiecte: [{ k: 'pastile', e: '💊', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acasă avem și produse de curățenie: detergentul, înălbitorul, soluția de curățat geamuri. Ele curăță, dar sunt otrăvitoare dacă ajung în gură sau în ochi.', s: { obiecte: CURATENIE } },
  { c: 'B', poza: 'arata', t: 'Pe ele vezi un semn de avertizare: un romb cu margine roșie și un desen negru în mijloc. Semnul acesta înseamnă: atenție, pericol!', s: { obiecte: [...CURATENIE, PERICOL] } },
  { c: 'B', poza: 'arata', t: 'Nu ne jucăm cu ele, nu le mirosim și nu le gustăm. La fel facem cu lichidele necunoscute din sticle și cu ciupercile sau fructele din pădure pe care nu le cunoaștem.', s: { obiecte: rand([['sticla', '🍶', 'lichid necunoscut'], ['ciuperca', '🍄', 'ciuperci'], ['fructe', '🫐', 'fructe necunoscute']], 160, { m: 90, tai: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva a înghițit din greșeală așa ceva?' },
  { c: 'B', poza: 'arata', t: 'Atunci spui imediat unui adult. Adultul cere ajutor la medic sau sună la unu-unu-doi.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 200, y: 160, m: 110 }, { k: 'telefon', w: '112', box: true, bg: '#d32f2f', c: '#fff', x: 424, y: 160, m: 50 }] } },
  { c: 'B', q: { text: 'Într-o sticlă de apă e un lichid cu miros ciudat. Ce faci?', var: ['nu îl beau și îl arăt unui adult', 'îl gust puțin', 'îl miros de aproape'], corect: 'nu îl beau și îl arăt unui adult', bine: 'Bravo! Ce nu cunoaștem nu gustăm.', rau: 'Uneori, în sticle vechi se pun produse de curățenie. Nu gustăm și nu mirosim, ci îl arătăm unui adult.' }, s: { obiecte: [{ k: 'sticla', e: '🍶', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Ce înseamnă semnul cu margine roșie de pe sticla de detergent?', var: ['atenție, pericol', 'e o băutură bună', 'e o jucărie'], corect: 'atenție, pericol', bine: 'Corect! Semnul ne avertizează că produsul e periculos.', rau: 'Semnul cu margine roșie înseamnă pericol. Produsul nu e de băut și nu e de joacă.' }, s: { obiecte: [...CURATENIE, PERICOL] } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, uită-te la etichetele produselor de curățenie din casă, fără să le deschizi. Găsește semnul de pericol. Apoi verificați că stau sus, unde nu ajung copiii mici.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 200, y: 160, m: 110 }, { ...PERICOL, x: 424, y: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit semnul pe sticla de înălbitor! Mama a pus-o pe un raft mai sus.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula substanțelor periculoase!', s: { obiecte: [], card: { titlu: '⭐ Mă feresc de substanțe', randuri: ['Nu gust, nu miros ce nu cunosc', 'Stau departe de fumul de țigară', 'Alcoolul nu este pentru copii', 'Medicamente doar de la un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Nu gust și nu miros ce nu cunosc. Stau departe de fum. Medicamentele le iau doar de la un adult.' });
  return [
    e('🚬 Fumul de țigară face rău...', 'plămânilor', ['nimănui', 'doar jucăriilor']),
    e('🍷 Băuturile cu alcool sunt...', 'doar pentru adulți', ['pentru copii', 'ca sucul']),
    e('💊 Medicamentele le iau...', 'doar de la un adult', ['fără să întreb, oricând', 'ca pe bomboane']),
    e('🧴 Detergentul este...', 'periculos dacă îl înghiți', ['o băutură', 'o jucărie']),
    e('Semnul cu margine roșie de pe etichetă înseamnă...', 'pericol', ['reducere', 'aliment gustos']),
    e('🍄 O ciupercă necunoscută din pădure...', 'nu o culeg și nu o mănânc', ['o gust', 'o mănânc crudă']),
    e('Cineva a înghițit din greșeală detergent. Ce faci?', 'spun imediat unui adult', ['tac', 'râd']),
    e('Unde se țin produsele de curățenie?', 'sus, unde nu ajung copiii mici', ['lângă jucării', 'pe masa din bucătărie']),
  ];
}
