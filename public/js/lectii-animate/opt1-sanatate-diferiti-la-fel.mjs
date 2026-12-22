// Educație pentru sănătate (opțional), clasa I: Diferiți și totuși la fel – solidaritatea cu persoanele cu nevoi. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-diferiti-la-fel', titlu: 'Diferiți și totuși la fel: solidaritatea cu persoanele cu nevoi', icon: '🤝', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-diferiti-la-fel'] };
export const CAPITOLE = ['Pornim', 'Diferiți', 'La fel', 'Ne ajutăm', 'Regula'];

const COPII = rand([['c1', '👧🏻'], ['c2', '🧒🏾'], ['c3', '👦🏼'], ['c4', '👧🏽'], ['c5', '🧑‍🦽']], 160, { m: 90 });
const NEVOI = rand([['ochelari', '👓', 'ochelari'], ['aparat', '🦻', 'aparat auditiv'], ['baston', '🧑‍🦯', 'baston alb'], ['scaun', '🧑‍🦽', 'scaun cu rotile']], 160, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre cât de diferiți suntem și cât de mult ne asemănăm.', s: { obiecte: COPII } },
  { c: 'C', poza: 'gandeste', t: 'Colegii mei nu seamănă deloc cu mine. Este ceva rău?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Fiecare om este unic. Pe lume nu există doi oameni la fel în toate.', s: { obiecte: COPII.map((o) => ({ ...o, lumina: true })) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unii dintre noi sunt înalți, alții sunt mai scunzi. Avem părul, ochii și vocea diferite.', s: { obiecte: COPII } },
  { c: 'B', poza: 'arata', t: 'Ne plac lucruri diferite. Unuia îi place să deseneze, altuia să joace fotbal, altuia să cânte sau să citească povești.', s: { obiecte: rand([['desen', '🎨', 'desen'], ['fotbal', '⚽', 'fotbal'], ['cantec', '🎤', 'cântec'], ['carte', '📚', 'povești']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unii oameni au nevoi speciale. Cineva vede mai greu și poartă ochelari. Cineva aude mai greu și are la ureche un aparat auditiv.', s: { obiecte: cu(NEVOI, ['ochelari', 'aparat'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O persoană care nu vede merge cu un baston alb. O persoană care nu poate merge pe picioare se deplasează cu un scaun cu rotile.', s: { obiecte: cu(NEVOI, ['baston', 'scaun'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum este fiecare om?', var: ['unic, diferit de ceilalți', 'la fel ca toți ceilalți', 'greșit, dacă e diferit'], corect: 'unic, diferit de ceilalți', bine: 'Corect! Fiecare om este unic.', rau: 'Fiecare om este unic. Să fii diferit nu este nimic rău, ci ceva firesc.' }, s: { obiecte: COPII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și totuși, în lucrurile importante suntem toți la fel. Toți vrem să avem prieteni, să ne jucăm și să învățăm.', s: { obiecte: rand([['prieteni', '🤝', 'prieteni'], ['joaca', '🧸', 'joacă'], ['scoala', '🎒', 'școală']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Toți ne bucurăm și toți ne întristăm uneori. Și toți vrem să fim tratați frumos.', s: { obiecte: rand([['bucurie', '😊'], ['tristete', '😢'], ['inima', '❤️']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci și colegul în scaun cu rotile vrea să se joace cu noi?' },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Poate juca multe jocuri împreună cu voi. Uneori schimbăm puțin regulile jocului, ca să se poată juca toată lumea.', s: { obiecte: [{ k: 'scaun', e: '🧑‍🦽', x: 200, y: 160, m: 110 }, { k: 'minge', e: '⚽', x: 312, y: 220, m: 60 }, { k: 'copil', e: '🧒', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce își doresc toți copiii, oricât de diferiți ar fi?', var: ['prieteni și joacă', 'să fie lăsați deoparte', 'să râdă alții de ei'], corect: 'prieteni și joacă', bine: 'Bravo! Toți copiii vor prieteni și joacă.', rau: 'Oricât de diferiți am fi, toți vrem prieteni, joacă și respect.' }, s: { obiecte: COPII } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A fi solidar înseamnă să fii alături de cel care are nevoie. Să-l ajuți și să nu-l lași singur.', s: { obiecte: [{ k: 'maini', e: '🤝', x: 312, y: 230, m: 120 }], creta: ['!solidaritate', 'sunt alături de cine are nevoie'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Când vrei să ajuți pe cineva, întâi întrebi: „Te pot ajuta?”. Apoi asculți răspunsul. Uneori, persoana se descurcă singură.', s: { obiecte: [{ k: 'intreb', w: 'Te pot ajuta?', box: true, bg: '#fff3e0', c: '#333', x: 312, y: 170, m: 38 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Poți ține ușa deschisă. Poți ajuta un coleg să-și strângă lucrurile. Îl poți chema la joacă pe cel rămas deoparte.', s: { obiecte: rand([['usa', '🚪', 'țin ușa'], ['ghiozdan', '🎒', 'strâng lucrurile'], ['joaca', '🤸', 'chem la joacă']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Nu râdem niciodată de cineva pentru cum arată sau pentru ce nu poate face. Un astfel de râs îl întristează pe celălalt.', s: { obiecte: [{ k: 'ras', e: '😂', x: 312, y: 160, m: 120, tai: true }] } },
  { c: 'B', q: { text: 'Un coleg nou nu are cu cine să se joace. Ce faci?', var: ['îl chem să se joace cu noi', 'mă prefac că nu-l văd', 'râd de el'], corect: 'îl chem să se joace cu noi', bine: 'Minunat! Așa colegul nou se simte bine printre voi.', rau: 'Cel mai frumos este să-l chemi la joacă. Așa nu mai rămâne singur.' }, s: { obiecte: [{ k: 'nou', e: '🧒', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Vrei să ajuți o persoană cu baston alb. Ce faci întâi?', var: ['o întreb: „Te pot ajuta?”', 'o trag de mână', 'îi iau bastonul'], corect: 'o întreb: „Te pot ajuta?”', bine: 'Exact! Întâi întrebăm, apoi ajutăm așa cum ne spune persoana.', rau: 'Întâi întrebăm politicos dacă are nevoie de ajutor. Bastonul o ajută să meargă, așa că nu îl luăm.' }, s: { obiecte: [{ k: 'baston', e: '🧑‍🦯', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: alege un coleg. Găsiți împreună trei lucruri prin care sunteți diferiți și trei lucruri prin care sunteți la fel.', s: { obiecte: [{ k: 'dif', w: 'diferiți: 1, 2, 3', box: true, bg: '#e3f2fd', c: '#333', x: 312, y: 120, m: 32 }, { k: 'lafel', w: 'la fel: 1, 2, 3', box: true, bg: '#e8f5e9', c: '#333', x: 312, y: 230, m: 32 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu și colega mea de bancă avem ochi de culori diferite. Dar pe noi ne bucură aceleași jocuri!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula prieteniei!', s: { obiecte: [], card: { titlu: '⭐ Diferiți și totuși la fel', randuri: ['Fiecare om este unic', 'Toți vrem prieteni, joacă și respect', 'Întreb: „Te pot ajuta?”', 'Nu râd de nimeni, chem pe toți la joacă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Fiecare om este unic, dar toți vrem prieteni, joacă și respect. Întâi întrebăm: „Te pot ajuta?”.' });
  return [
    e('Fiecare om este...', 'unic', ['la fel cu toți', 'greșit']),
    e('🧑‍🦯 O persoană care nu vede merge cu...', 'un baston alb', ['o umbrelă', 'o minge']),
    e('🦻 Aparatul auditiv ajută o persoană să...', 'audă mai bine', ['alerge mai repede', 'vadă mai bine']),
    e('Ce vor toți copiii, oricât de diferiți ar fi?', 'prieteni, joacă și respect', ['să fie lăsați singuri', 'să se râdă de ei']),
    e('Înainte să ajuți pe cineva, îl întrebi...', '„Te pot ajuta?”', ['„De ce ești așa?”', 'nimic, îl tragi de mână']),
    e('A fi solidar înseamnă...', 'să fii alături de cine are nevoie', ['să râzi de cei diferiți', 'să te joci doar singur']),
    e('Un coleg stă singur în pauză. Ce faci?', 'îl chem la joacă', ['râd de el', 'îl ocolesc']),
    e('🧑‍🦽 Colegul în scaun cu rotile...', 'se poate juca împreună cu noi', ['nu are voie la joacă', 'trebuie lăsat deoparte']),
  ];
}
