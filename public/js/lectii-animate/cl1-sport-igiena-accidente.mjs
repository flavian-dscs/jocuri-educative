// Educație fizică, clasa I: Igiena echipamentului (ce purtăm, ce scoatem, sacul de sport) și prevenirea accidentelor. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-igiena-accidente', titlu: 'Echipamentul curat și fără accidente', icon: '🎒', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-igiena-echipament-accidente'] };
export const CAPITOLE = ['Pornim', 'Echipamentul', 'Sacul de sport', 'Fără accidente', 'Regula'];

const ECHIPAMENT = rand([['tricou', '👕', 'tricou de bumbac'], ['pant', '🩳', 'pantaloni lejeri'], ['adidasi', '👟', 'adidași pe măsură']], 140, { m: 90 });
const SAC = coloanaCuv([['s1', 'echipament curat'], ['s2', 'șosete de schimb'], ['s3', 'prosopul meu'], ['s4', 'sticla mea cu apă']], 80, {}, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum ne pregătim echipamentul și cum ne ferim de accidente la ora de sport.', s: { obiecte: [{ k: 'd', e: '🎒', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Echipamentul de sport: un tricou de bumbac, care lasă pielea să respire, pantaloni lejeri și adidași pe măsura piciorului, cu șireturile legate.', s: { obiecte: ECHIPAMENT } },
  { c: 'B', poza: 'arata', t: 'Înainte de oră ne scoatem ceasul, brățările și cerceii. Părul lung îl prindem cu un elastic moale.', s: { obiecte: rand([['ceas', '⌚', 'ceasul'], ['inel', '💍', 'bijuteriile']], 150, { m: 100, tai: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu pot să rămân cu brățara?' },
  { c: 'B', poza: 'arata', t: 'Se poate agăța de un coleg sau de un aparat și te poate răni pe tine sau pe el.' },
  { c: 'B', q: { text: 'Ce facem cu ceasul înainte de ora de sport?', var: ['îl scoatem', 'îl strângem mai tare', 'îl împrumutăm'], corect: 'îl scoatem', bine: 'Corect! Fără ceas și bijuterii la sport.', rau: 'Ceasul și bijuteriile le scoatem înainte de sport.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În sacul de sport punem: echipamentul curat, șosete de schimb, prosopul nostru și sticla noastră cu apă.', s: { obiecte: SAC } },
  { c: 'B', poza: 'arata', t: 'Prosopul și sticla de apă sunt doar ale noastre. Nu le împrumutăm, ca să nu ne dăm microbii unii altora.', s: { obiecte: cu(SAC, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă, echipamentul merge la spălat după fiecare oră, iar adidașii stau la aerisit. Așa sacul e gata pentru data viitoare.' },
  { c: 'B', q: { text: 'Sticla cu apă de la sport este...', var: ['doar a mea', 'a întregii clase', 'a oricui'], corect: 'doar a mea', bine: 'Bravo! Fiecare bea din sticla lui.', rau: 'Fiecare copil bea doar din sticla lui, ca să nu se transmită microbii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Multe accidente se pot preveni. Întâi ne încălzim, ca mușchii să se pregătească de efort.', s: { obiecte: [{ k: 'd', e: '🔥', x: 312, y: 150, m: 110, l: 'încălzirea' }] } },
  { c: 'B', poza: 'arata', t: 'Ne uităm pe unde alergăm. Apa vărsată pe jos te face să aluneci, iar o minge rătăcită te poate face să cazi. Spunem imediat profesorului.', s: { obiecte: rand([['apa', '💧', 'apă pe jos'], ['minge', '⚽', 'minge rătăcită']], 150, { m: 100, lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sport nu mestecăm gumă și nu ținem nimic în gură. Ne putem îneca!' },
  { c: 'C', poza: 'bucuros', t: 'Iar dacă mă zgârii sau mă lovesc, spun imediat profesorului!' },
  { c: 'B', q: { text: 'Vezi apă vărsată pe jos în sală. Ce faci?', var: ['spun profesorului', 'alerg prin ea', 'tac'], corect: 'spun profesorului', bine: 'Corect! Profesorul o șterge și nimeni nu alunecă.', rau: 'Spunem imediat profesorului, ca să nu alunece nimeni.' } },
  { c: 'B', q: { text: 'De ce nu mestecăm gumă la sport?', var: ['ne putem îneca', 'e prea dulce', 'face zgomot'], corect: 'ne putem îneca', bine: 'Bravo! În timpul efortului guma ne poate îneca.', rau: 'La sport nu mestecăm gumă, pentru că ne putem îneca.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: echipament curat și potrivit, fără bijuterii, lucrurile noastre doar ale noastre, iar la sport privim terenul și anunțăm orice pericol.', s: { obiecte: [], card: { titlu: '⭐ Echipament și siguranță', randuri: ['Fără ceas, brățări, cercei', 'Prosopul și sticla: doar ale mele', 'Mă încălzesc, privesc, anunț'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La sport purtăm echipament curat, fără bijuterii, folosim doar prosopul și sticla noastră și anunțăm imediat orice pericol.' });
  return [
    e('👕 Tricoul de sport e bine să fie din...', 'Din ce e bine să fie tricoul de sport?', 'bumbac', ['plastic', 'hârtie']),
    e('⌚ Înainte de sport, ceasul îl...', 'Ce facem cu ceasul înainte de sport?', 'scoatem', ['strângem', 'împrumutăm']),
    e('Părul lung îl prindem cu...', null, 'un elastic moale', ['o agrafă ascuțită', 'un creion']),
    e('Prosopul meu de sport îl folosesc...', null, 'doar eu', ['toată clasa', 'oricine']),
    e('Apa vărsată pe jos ne poate face să...', null, 'alunecăm', ['zburăm', 'cântăm']),
    e('Înainte de efort ne...', null, 'încălzim', ['culcăm', 'ascundem']),
  ];
}
