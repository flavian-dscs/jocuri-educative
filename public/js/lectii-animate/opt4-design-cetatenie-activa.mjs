// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Rolul meu în comunitate: decizii democratice și participare activă.
// Rolul elevului în comunitate (drepturi și responsabilități); imaginarea de soluții la nivelul școlii sau al
// comunității; organizarea și punerea lor în practică; luarea deciziilor în mod democratic (fiecare își spune
// părerea, votul, majoritatea, respectul pentru cei care au altă părere, reprezentanții aleși); participarea activă
// în viața comunității. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-cetatenie-activa', titlu: 'Rolul meu în comunitate: decizii democratice și participare activă', icon: '🗳️', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-cetatenie-activa'] };
export const CAPITOLE = ['Pornim', 'Rolul meu', 'Decidem democratic', 'De la idee la faptă', 'Participăm activ', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROLURI = [
  { k: 'eu', e: '🧒', l: 'eu', x: 312, y: 170, m: 90 },
  et('fam', '🏠 în familie', 130, 80, '#bfdbfe', 24), et('cls', '🏫 în clasă', 494, 80, '#bfdbfe', 24),
  et('sc', '🎒 în școală', 130, 270, '#bbf7d0', 24), et('loc', '🏘️ în localitate', 494, 270, '#bbf7d0', 24),
];
const PASI_VOT = coloanaCuv([['v1', '1. Fiecare își spune părerea'], ['v2', '2. Ascultăm toate propunerile'], ['v3', '3. Votăm'], ['v4', '4. Câștigă majoritatea'], ['v5', '5. Respectăm decizia, cu toții']], 50, { m: 24, bg: '#ffffff' }, 64);
const VOT = [
  et('n1', '📖 Colțul Poveștilor', 160, 100, '#fde68a', 24), et('b1', '✋ 14', 160, 180, '#ffffff', 30),
  et('n2', '🦉 Cuibul Cititorilor', 464, 100, '#fde68a', 24), et('b2', '✋ 10', 464, 180, '#ffffff', 30),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Anul acesta ai învățat cum se face o schimbare. Azi aflăm ceva și mai important: rolul tău în comunitate.', s: { obiecte: [{ k: 'stea', e: '🌟', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Rolul meu? Eu doar învăț și mă joc.' },
  { c: 'B', poza: 'bucuros', t: 'Înveți și te joci, dar faci și parte din comunitate. Un cetățean activ este o persoană care se implică în viața comunității, nu doar privește. Și copiii pot fi cetățeni activi!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tu faci parte din mai multe comunități în același timp: familia, clasa, școala și localitatea. În fiecare ai un rol.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Ca elev, ai drepturi: să înveți, să fii ascultat, să fii în siguranță, să-ți spui părerea. Și ai responsabilități: să-i respecți pe ceilalți, să ai grijă de lucrurile comune, să te implici.', s: { obiecte: [et('dr', '✋ drepturi: să fiu ascultat, să fiu în siguranță', 312, 110, '#bfdbfe', 22), et('rs', '🤲 responsabilități: respect, grijă, implicare', 312, 220, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Care este o responsabilitate a elevului în școală?', var: ['să aibă grijă de lucrurile comune', 'să facă doar ce vrea', 'să nu asculte pe nimeni'], corect: 'să aibă grijă de lucrurile comune', bine: 'Corect! Băncile, cărțile și curtea sunt ale tuturor.', rau: 'Responsabilitatea înseamnă grijă și respect. Avem grijă de lucrurile comune.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când un grup trebuie să ia o hotărâre, o putem lua democratic. Asta înseamnă că fiecare are dreptul să-și spună părerea și că decide majoritatea, prin vot.', s: { obiecte: PASI_VOT } },
  { c: 'B', poza: 'arata', t: 'Exemplu: clasa alege un nume pentru colțul de lectură. Sunt două propuneri. Paisprezece copii votează pentru Colțul Poveștilor, zece pentru Cuibul Cititorilor.', s: { obiecte: VOT } },
  { c: 'B', q: { text: 'Paisprezece voturi pentru Colțul Poveștilor, zece pentru Cuibul Cititorilor. Ce nume câștigă?', var: ['Cuibul Cititorilor', 'Colțul Poveștilor', 'niciunul'], corect: 'Colțul Poveștilor', bine: 'Bravo! Colțul Poveștilor a primit mai multe voturi, deci a votat majoritatea.', rau: 'Paisprezece este mai mult decât zece. Câștigă Colțul Poveștilor, propunerea majorității.' }, s: { obiecte: cu(VOT, ['n1', 'b1'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar cei zece care au votat altfel? Ei au pierdut?' },
  { c: 'B', poza: 'arata', t: 'Nu! Părerea lor a fost ascultată și respectată. Toată clasa respectă decizia, iar ideea lor poate fi folosită altă dată, de exemplu pentru numele revistei clasei.', s: { obiecte: [et('rsp', '🤝 respectăm decizia și pe cei cu altă părere', 312, 150, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Uneori alegem prin vot un reprezentant, care vorbește în numele nostru: șeful clasei sau reprezentantul în consiliul elevilor. Alegem pe cineva care ascultă și e corect, nu doar pe cel mai bun prieten.', s: { obiecte: [{ k: 'rep', e: '🙋', x: 312, y: 130, m: 120 }, et('ce', 'consiliul elevilor', 312, 270, '#fde68a', 28)] } },
  { c: 'B', q: { text: 'Ce înseamnă o decizie democratică?', var: ['decide cel mai înalt copil', 'fiecare își spune părerea și decide majoritatea', 'decide cine strigă mai tare'], corect: 'fiecare își spune părerea și decide majoritatea', bine: 'Corect! Toți sunt ascultați, iar majoritatea hotărăște.', rau: 'Într-o democrație nu decide cel mai tare. Toți își spun părerea și se votează.' }, s: { obiecte: PASI_VOT } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un cetățean activ nu doar se plânge de probleme, ci imaginează soluții și le pune în practică. Exact ca în pașii metodei: observăm, căutăm idei, ne organizăm, acționăm.', s: { obiecte: rand([['s1', '👀', 'observăm'], ['s2', '💡', 'idei'], ['s3', '📋', 'ne organizăm'], ['s4', '🛠️', 'acționăm']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'De exemplu, consiliul elevilor propune o zi a jocurilor de altădată. Clasele votează data, fiecare clasă pregătește un joc, iar profesorii și părinții ajută la organizare.', s: { obiecte: [{ k: 'joc', e: '🪀', x: 200, y: 150, m: 110 }, { k: 'sotron', e: '🟨', l: 'șotron', x: 430, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce face un cetățean activ când vede o problemă?', var: ['se plânge și atât', 'se preface că nu a văzut-o', 'caută soluții și se implică'], corect: 'caută soluții și se implică', bine: 'Bravo! Asta înseamnă participare activă.', rau: 'Plânsul sau ignorarea nu schimbă nimic. Un cetățean activ caută soluții și se implică.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Poți participa activ în multe feluri: îți spui părerea în clasă, votezi atunci când se ia o hotărâre, faci voluntariat cu familia, ajuți la o acțiune de plantare sau de curățenie organizată de adulți.', s: { obiecte: coloanaCuv([['p1', '🗣️ îmi spun părerea'], ['p2', '🗳️ votez în clasă'], ['p3', '🤲 fac voluntariat cu familia'], ['p4', '🌳 ajut la plantări, cu adulții']], 70, { m: 24, bg: '#bbf7d0' }, 72) } },
  { c: 'B', poza: 'arata', t: 'În unele localități există și un consiliu al copiilor, unde copiii își spun părerea despre parcuri, străzi sau școli, iar primăria îi ascultă.', s: { obiecte: [{ k: 'prim', e: '🏛️', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Care este un exemplu de participare activă?', var: ['votez în clasă și îmi spun părerea', 'nu mă interesează nimic', 'aștept să facă alții totul'], corect: 'votez în clasă și îmi spun părerea', bine: 'Perfect! Fiecare voce contează.', rau: 'Dacă așteptăm să facă alții totul, nu participăm. Participăm când votăm și ne spunem părerea.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: organizați în clasă un vot democratic. Alegeți împreună o activitate pentru ultima zi de școală. Fiecare face o propunere, le ascultați pe toate, apoi votați cu bilețele.', s: { obiecte: [{ k: 'urna', e: '🗳️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu propun un picnic în parc! Dar dacă majoritatea alege altceva, mă bucur și așa. Important e că am fost ascultat.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fiecare voce contează, iar tu poți face schimbarea!', s: { obiecte: [], card: { titlu: '⭐ Cetățean activ', randuri: ['Am drepturi și responsabilități în comunitate', 'Decidem democratic: toți vorbesc, votăm, respectăm decizia', 'Nu doar mă plâng: propun soluții și mă implic'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Un cetățean activ se implică: își spune părerea, votează și propune soluții.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un cetățean activ...', 'se implică în viața comunității', ['doar privește', 'se plânge și atât']),
    e('Care este un drept al elevului?', 'să-și spună părerea', ['să strice băncile', 'să nu respecte pe nimeni']),
    e('Care este o responsabilitate a elevului?', 'să-i respecte pe ceilalți', ['să lipsească de la ore', 'să strige în clasă']),
    e('Într-o decizie democratică decide...', 'majoritatea, prin vot', ['cel care strigă mai tare', 'un singur copil']),
    e('Ce facem cu cei care au votat altfel?', 'le respectăm părerea', ['râdem de ei', 'nu mai vorbim cu ei'], 'Toată clasa respectă decizia și pe cei care au altă părere.'),
    e('Reprezentantul clasei este ales...', 'prin vot', ['de cel mai înalt copil', 'la întâmplare']),
    e('Un reprezentant bun...', 'ascultă și este corect', ['face doar ce vrea el', 'nu vorbește cu nimeni']),
    e('Care este un exemplu de participare activă?', 'ajut la o plantare organizată de adulți', ['stau și mă uit', 'aștept să facă alții']),
    e('Înainte de vot, ce facem cu propunerile?', 'le ascultăm pe toate', ['ascultăm doar una', 'nu le ascultăm']),
  ];
}
