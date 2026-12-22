// Opțional „Comunicare relațională”, clasa a IV-a: Cele 3 roluri – actor, receptor, observator;
// cum mă adresez interlocutorului în funcție de statutul lui (exercitarea rolurilor). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-actor-receptor-observator', titlu: 'Actor, receptor, observator. Cum mă adresez fiecăruia', icon: '👥', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-actor-receptor-observator'] };
export const CAPITOLE = ['Pornim', 'Cele trei roluri', 'Rolurile se schimbă', 'Cum mă adresez', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROLURI = rand([['actor', '🎬', 'actorul: face, spune'], ['rec', '📥', 'receptorul: primește'], ['obs', '👀', 'observatorul: vede']], 150, { m: 90 });
const SCENA = [
  { k: 'luca', e: '👦', l: 'Luca – actor', x: 130, y: 130, m: 90 },
  { k: 'cr', e: '✏️', x: 230, y: 130, m: 50 },
  { k: 'maria', e: '👧', l: 'Maria – receptor', x: 330, y: 130, m: 90 },
  { k: 'elena', e: '👧', l: 'Elena – observator', x: 510, y: 250, m: 80 },
];
const PUTERE = coloanaCuv([['pa', '🎬 Actor: răspund de ce spun și fac'], ['pr', '📥 Receptor: aleg cum primesc'], ['po', '👀 Observator: aleg dacă și cum intervin']], 90, { m: 22, bg: '#bfdbfe' }, 85);
const ADRESARE = [
  et('ad', '👩‍🏫 Adulți, învățătoare: dumneavoastră', 312, 60, '#bfdbfe', 22),
  et('ad2', 'Bună ziua! Vă rog... Vă mulțumesc!', 312, 115, '#ffffff', 20),
  et('co', '🧒 Colegi, prieteni: tu', 312, 180, '#bbf7d0', 22),
  et('co2', 'Salut! Mă ajuți puțin, te rog?', 312, 235, '#ffffff', 20),
  et('mic', '👶 Copii mai mici: cuvinte simple, răbdare', 312, 305, '#fde68a', 22),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. În orice întâmplare dintre oameni există trei roluri: actorul, receptorul și observatorul. Azi le descoperim și învățăm cum vorbim cu fiecare om, după locul lui față de noi.' },
  { c: 'C', poza: 'gandeste', t: 'Actor, ca la film?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape. Actorul este cel care face sau spune ceva: el pornește acțiunea. Receptorul este cel care primește: lui i se adresează vorba sau fapta.', s: { obiecte: cu(ROLURI, ['actor', 'rec'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Observatorul este cel care vede din afară ce se întâmplă. Nu vorbește și nu primește direct, dar vede tot și poate alege ce face.', s: { obiecte: cu(ROLURI, 'obs', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite o scenă. Luca îi dă Mariei un creion. Elena se uită la ei din banca vecină. Luca este actorul, Maria este receptorul, iar Elena este observatorul.', s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Sofia îi spune lui Dan o glumă. Ce rol are Dan?', var: ['receptor', 'actor', 'observator'], corect: 'receptor', bine: 'Corect! Dan primește gluma, deci e receptor.', rau: 'Sofia spune gluma, deci ea e actorul. Dan o primește: el e receptorul.' }, s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Un copil privește doi colegi care se joacă. Ce rol are el?', var: ['observator', 'actor', 'receptor'], corect: 'observator', bine: 'Bravo! El vede din afară, deci e observator.', rau: 'Copilul nu face și nu primește nimic direct. El vede din afară: e observator.' }, s: { obiecte: ROLURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rolurile nu stau pe loc. Când Maria îi răspunde lui Luca: Mulțumesc!, ea devine actor, iar Luca devine receptor. Într-un dialog, rolurile se schimbă mereu.', s: { obiecte: [{ k: 'm', e: '👧', l: 'Maria – actor', x: 170, y: 140, m: 100 }, { k: 's', e: '🔄', x: 312, y: 140, m: 70 }, { k: 'l', e: '👦', l: 'Luca – receptor', x: 454, y: 140, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci și observatorul poate deveni actor?' },
  { c: 'B', poza: 'arata', t: 'Da! Dacă Elena vede că Maria nu are radieră și îi oferă una, ea trece din observator în actor. Fiecare rol vine cu puterea de a alege ce fac.', s: { obiecte: cu(SCENA, 'elena', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când sunt actor, răspund de ce spun și de ce fac. Când sunt receptor, aleg cum primesc. Când sunt observator, aleg dacă intervin, cum intervin sau dacă chem un adult.', s: { obiecte: PUTERE } },
  { c: 'B', q: { text: 'Elena vede că Maria nu are radieră și îi dă una. Ce rol are acum Elena?', var: ['actor', 'observator', 'receptor'], corect: 'actor', bine: 'Perfect! Elena a făcut ceva, deci a devenit actor.', rau: 'Elena nu mai doar privește: ea face ceva. A trecut din observator în actor.' }, s: { obiecte: PUTERE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, cum mă adresez interlocutorului? Interlocutorul este omul cu care vorbesc. Felul în care vorbesc depinde de statutul lui: e adult sau copil, îl cunosc bine sau nu, ce rol are.', s: { obiecte: [{ k: 'eu', e: '🧒', l: 'eu', x: 200, y: 150, m: 100 }, { k: 'b', e: '💬', x: 312, y: 110, m: 60 }, { k: 'el', e: '🧑', l: 'interlocutorul', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Cu adulții pe care nu-i cunosc bine, cu învățătoarea sau cu directoarea, vorbesc cu dumneavoastră și folosesc formule de politețe: Bună ziua, vă rog, vă mulțumesc.', s: { obiecte: cu(ADRESARE, ['ad', 'ad2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu colegii și prietenii vorbesc cu tu, mai liber, dar tot cu respect: Salut! Mă ajuți puțin, te rog?', s: { obiecte: cu(ADRESARE, ['co', 'co2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu un copil mai mic folosesc cuvinte simple, vorbesc rar și am răbdare. Cu bunicii vorbesc cu căldură și cu respect, așa cum se obișnuiește în familia mea.', s: { obiecte: cu(ADRESARE, 'mic', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum o saluți pe vecina în vârstă de la etajul doi?', var: ['Bună ziua!', 'Salut, ce faci?', 'Hei, tu!'], corect: 'Bună ziua!', bine: 'Corect! Unui adult îi spunem Bună ziua!', rau: 'Salut și Hei sunt pentru prieteni. Unui adult îi spunem politicos: Bună ziua!' }, s: { obiecte: ADRESARE } },
  { c: 'B', q: { text: 'Ce îi spui doamnei bibliotecare?', var: ['Vă rog să-mi împrumutați o carte.', 'Dă-mi o carte!', 'Hai, dă-mi și mie una.'], corect: 'Vă rog să-mi împrumutați o carte.', bine: 'Bravo! Ai folosit dumneavoastră și vă rog.', rau: 'Bibliotecara este un adult, așa că îi vorbim cu dumneavoastră: Vă rog să-mi împrumutați o carte.' }, s: { obiecte: ADRESARE } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu vorbesc la fel cu toată lumea, dar respectul e pentru toți.' },
  { c: 'B', poza: 'arata', t: 'Exact! Se schimbă cuvintele, nu respectul. Și ține minte: cu adulții străini păstrăm distanța. Nu le dăm date personale și nu plecăm cu ei. Dacă un străin insistă, cerem ajutorul unui adult de încredere.', s: { obiecte: [et('s1', '🚫 nu dau date personale', 312, 110, '#fecdd3', 24), et('s2', '🚫 nu plec cu un străin', 312, 200, '#fecdd3', 24), et('s3', '🧑‍🏫 cer ajutorul unui adult de încredere', 312, 290, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Activitate: azi, observă trei situații din jurul tău. Notează pentru fiecare cine a fost actorul, cine a fost receptorul și cine a fost observatorul. Apoi gândește-te: cum s-au adresat unii altora?', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'bucuros', t: 'La masă, eu sunt actor când povestesc despre școală, iar fratele meu e receptor. Pisica e observatoare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei roluri și cum vorbim cu fiecare om.', s: { obiecte: [], card: { titlu: '⭐ Cele trei roluri', randuri: ['🎬 Actorul face sau spune ceva', '📥 Receptorul primește', '👀 Observatorul vede din afară și poate alege', '🗣️ Mă adresez după statut: dumneavoastră sau tu, cu respect pentru toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Actorul face sau spune, receptorul primește, observatorul vede din afară. Adulților le vorbim cu dumneavoastră, prietenilor cu tu.' });
  return [
    e('Cine pornește acțiunea?', 'actorul', ['receptorul', 'observatorul']),
    e('Cel căruia i se adresează vorba este...', 'receptorul', ['actorul', 'observatorul']),
    e('Cine vede din afară ce se întâmplă?', 'observatorul', ['actorul', 'receptorul']),
    e('Receptorul răspunde. Ce devine el?', 'actor', ['observator', 'nimic']),
    e('Interlocutorul este...', 'omul cu care vorbesc', ['un instrument', 'o carte']),
    e('Doamnei directoare îi spun...', 'Bună ziua! Vă rog...', ['Salut! Dă-mi...', 'Hei, tu!']),
    e('Colegului de bancă îi spun...', 'Mă ajuți, te rog?', ['Vă rog să mă ajutați, domnule!', 'Ajută-mă imediat!']),
    e('Cu un copil mai mic vorbesc...', 'simplu și cu răbdare', ['repede și tare', 'cu cuvinte grele']),
    e('Un străin îmi cere adresa. Ce fac?', 'nu i-o dau și cer ajutor', ['i-o spun', 'plec cu el']),
  ];
}
