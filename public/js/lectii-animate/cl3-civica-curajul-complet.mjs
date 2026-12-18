// Educație civică, clasa a III-a (varianta Completă): Curajul opus lașității – trăsătură morală; frica, emoție
// firească ce ne avertizează; definiția curajului; curajul fizic și curajul moral; curajul de a cere ajutor unui adult;
// lașitatea (tăcerea care lasă vina pe altul) și repararea ei; nesăbuința; capcane: a cere ajutor nu e pârâre,
// nu rezolvi singur un pericol, frica de râsetele grupului; trei pași când ți-e frică; adulții de încredere;
// siguranța: spui nu unui necunoscut și le spui imediat părinților.
// Întâmplări originale: „Poezia Ioanei” și „Ghiveciul spart”, de Bali. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-curajul-complet', baza: 'cl3-civica-curajul', titlu: 'Curajul opus lașității', icon: '🦁', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-curajul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FRICA = [
  { k: 'inima', e: '💓', l: 'inima bate repede', x: 170, y: 130, m: 90 },
  { k: 'gen', e: '🦵', l: 'genunchii tremură', x: 454, y: 130, m: 90 },
  { k: 'semnal', w: 'Frica e un semnal: atenție, poate fi un pericol!', box: true, bg: '#fde68a', m: 21, x: 312, y: 300 },
];
const DEF = [
  { k: 'leu', e: '🦁', x: 312, y: 110, m: 110 },
  { k: 'def', w: 'Curajul: fac ce e bine, deși mi-e frică.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 260 },
];
const SCENA = [
  { k: 'scena', e: '🎭', l: 'serbarea de iarnă', x: 170, y: 140, m: 110 },
  { k: 'ioana', e: '👧', l: 'Ioana', x: 454, y: 140, m: 110 },
];
const XC = [160, 464];
const DOUA = [
  { k: 'hf', w: 'CURAJ FIZIC', box: true, bg: '#bfdbfe', m: 22, x: XC[0], y: 50 },
  { k: 'hm', w: 'CURAJ MORAL', box: true, bg: '#fde68a', m: 22, x: XC[1], y: 50 },
  ...coloanaCuv([['f1', 'învăț să înot'], ['f2', 'urc pe scenă'], ['f3', 'îmi fac un vaccin']], 125, { m: 20, bg: '#dbeafe' }, 65, XC[0]),
  ...coloanaCuv([['m1', 'spun adevărul'], ['m2', 'apăr un coleg'], ['m3', 'spun nu când insistă alții']], 125, { m: 20, bg: '#fef3c7' }, 65, XC[1]),
];
const AJUTOR = [
  { k: 'sos', e: '🙋', x: 312, y: 110, m: 110 },
  ...coloanaCuv([['a1', 'Mă necăjește cineva.'], ['a2', 'M-am rătăcit.'], ['a3', 'E prea greu pentru mine.']], 220, { m: 20, bg: '#dcfce7' }, 55),
];
const GHIVECI = [
  { k: 'minge', e: '⚽', l: 'mingea lui Andrei', x: 130, y: 140, m: 80 },
  { k: 'ghiveci', e: '🪴', l: 'ghiveciul spart', x: 312, y: 140, m: 100 },
  { k: 'paul', e: '🧒', l: 'Paul, colegul nou', x: 494, y: 140, m: 90 },
];
const SITUATII = coloanaCuv([
  ['s1', 'Mira urcă pe acoperișul magaziei, provocată de colegi.'],
  ['s2', 'Tibi recunoaște: Am uitat să fac tema.'],
  ['s3', 'Sami vede un coleg îmbrâncit, se face că nu vede și pleacă.'],
], 90, { m: 18 }, 95);
const PARA = [
  { k: 'h1', w: 'PÂRĂSC', box: true, bg: '#fecaca', m: 24, x: 160, y: 60 },
  { k: 'h2', w: 'CER AJUTOR', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 60 },
  { k: 'd1', w: 'ca să-i fac cuiva necaz', box: true, m: 19, x: 160, y: 150 },
  { k: 'd2', w: 'ca să opresc un rău', box: true, m: 19, x: 464, y: 150 },
  { k: 'd3', w: 'ca să apăr pe cineva', box: true, m: 19, x: 464, y: 215 },
];
const TREI_PASI = coloanaCuv([['t1', '🌬️ Respir adânc și încet.'], ['t2', '💭 Îmi spun: pot să încerc.'], ['t3', '🙋 Dacă e prea greu, cer ajutor.']], 100, { m: 24, bg: '#dcfce7' }, 85);
const ADULTI = rand([['par', '👨‍👩‍👧', 'părinții'], ['bun', '👵', 'bunicii'], ['inv', '👩‍🏫', 'învățătoarea'], ['ant', '🧑‍🏫', 'antrenorul']], 170, { m: 76 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre curaj și despre opusul lui, lașitatea. Și despre frică, pentru că fără ea nu există curaj.', s: { obiecte: [{ k: 'leu', e: '🦁', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Curajul și lașitatea sunt trăsături morale, ca bunătatea și sinceritatea. Le vedem în ce facem atunci când ne e frică. Spune-mi, ție de ce ți-e frică uneori?' },
  { c: 'C', poza: 'gandeste', t: 'Mi-e frică să vorbesc în fața clasei. Și de câinii mari. Și puțin de întuneric.' },
  { c: 'B', poza: 'arata', t: 'Toate sunt firești. Frica este o emoție care ne apără: ne spune atenție, aici poate fi un pericol. O simt și adulții, și sportivii, și pompierii.', s: { obiecte: FRICA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum, definiția. Curajul înseamnă să faci ce e bine, deși ți-e frică. Curajos nu e cel fără frică, ci cel care își ascultă frica, se gândește și apoi face pasul cel bun.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Ioanei. La serbarea de iarnă, ea trebuia să spună o poezie. În culise îi tremurau mâinile și voia să fugă acasă.', s: { obiecte: SCENA } },
  { c: 'B', poza: 'arata', t: 'A respirat adânc de trei ori și a căutat-o pe mama ei în sală. A început. La a doua strofă a încurcat un vers, dar a mers mai departe. La final, toată sala a aplaudat.', s: { obiecte: [...SCENA, { k: 'apl', e: '👏', l: 'aplauze', x: 312, y: 300, m: 70 }] } },
  { c: 'B', q: { text: 'Ce arată că Ioana a avut curaj?', var: ['a recitat, deși îi era frică', 'nu i-a fost deloc frică', 'n-a greșit niciun vers'], corect: 'a recitat, deși îi era frică', bine: 'Corect! Îi era frică și chiar a greșit un vers. Curajul a fost că a mers mai departe.', rau: 'Ioanei îi era frică și a încurcat un vers. Curajul ei a fost că a recitat totuși, până la capăt.' } },
  { c: 'B', poza: 'arata', t: 'Curajul are două feluri. Curajul fizic înseamnă să faci ceva greu sau nou cu corpul tău. Curajul moral înseamnă să faci ce e drept: să spui adevărul, să aperi pe cineva, să spui nu când alții insistă.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Să recunoști că tu ai spart vaza este curaj...', var: ['moral', 'fizic'], corect: 'moral', bine: 'Bravo! Nu e greu pentru corp, ci pentru inimă. Spui adevărul deși îți e teamă de ceartă: asta e curaj moral.', rau: 'Să spui adevărul nu cere putere în mușchi, ci curaj să faci ce e drept. Este curaj moral.' } },
  { c: 'B', poza: 'arata', t: 'Mai e un curaj, poate cel mai important: să ceri ajutor. Când te necăjește cineva, când te-ai rătăcit sau când ceva e prea greu pentru tine, să spui unui adult nu e slăbiciune. E un pas curajos.', s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'Opusul curajului este lașitatea. Lașul lasă frica să hotărască în locul lui. Fuge de răspundere și îi lasă pe alții să plătească pentru greșeala lui.' },
  { c: 'B', poza: 'arata', t: 'Ascultă. În pauză, Andrei a șutat mingea în clasă și a spart ghiveciul de pe pervaz. Când doamna învățătoare a întrebat cine a fost, el a tăcut. Bănuiala a căzut pe Paul, colegul nou, care stătea lângă geam.', s: { obiecte: GHIVECI } },
  { c: 'B', q: { text: 'Ce a fost tăcerea lui Andrei?', var: ['lașitate', 'curaj', 'modestie'], corect: 'lașitate', bine: 'Corect. Andrei a fugit de răspundere și l-a lăsat pe Paul să fie bănuit pe nedrept.', rau: 'Andrei a tăcut din frică, iar vina a căzut pe Paul. Asta este lașitate.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă recunoștea, primea o pedeapsă!' },
  { c: 'B', poza: 'arata', t: 'Poate. Dar a doua zi, Andrei n-a mai suportat să-l vadă pe Paul trist. A recunoscut și a adus un ghiveci nou, cu banii lui de buzunar. Doamna i-a spus că se bucură că a ales adevărul.', s: { obiecte: cu(GHIVECI, 'ghiveci', { e: '🌱', l: 'ghiveciul nou', lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Mai avem un cuvânt: nesăbuința. Înseamnă să te pui în pericol fără rost, doar ca să arăți că nu ți-e frică. Seamănă cu curajul, dar nu e.', s: { obiecte: [{ k: 'nes', w: 'NESĂBUINȚĂ = pericol fără rost', box: true, bg: '#fecaca', m: 26, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Acum tu. Pe tablă sunt trei situații. Spune-mi pentru fiecare: e curaj, lașitate sau nesăbuință?', s: { obiecte: SITUATII } },
  { c: 'C', poza: 'gandeste', t: 'Mira e curajoasă, că nu s-a temut. Tibi a spus adevărul, deci curaj. Iar Sami a fost laș.' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate la Tibi și la Sami. Dar Mira nu e curajoasă, e nesăbuită: acoperișul putea ceda, iar ea nu câștiga nimic. Curaj ar fi fost să spună: Nu, e periculos.', s: { obiecte: SITUATII.map((o) => ({ ...o, bg: o.k === 's1' ? '#fecaca' : o.k === 's2' ? '#bbf7d0' : '#e5e7eb', lumina: o.k === 's1' })) } },
  { c: 'B', q: { text: 'Cum îl putea ajuta Sami pe colegul îmbrâncit, fără să se pună în pericol?', var: ['chema repede un adult', 'se bătea cu ei', 'se făcea că nu vede'], corect: 'chema repede un adult', bine: 'Bravo! Un adult poate opri îmbrânceala. Sami putea apoi să stea lângă coleg, ca să nu se simtă părăsit.', rau: 'Bătaia face răul mai mare, iar tăcerea e lașitate. Sami putea chema repede un adult.' } },
  { c: 'B', q: { text: 'În parc, un necunoscut îți spune să mergi cu el să vezi niște căței. Ce faci?', var: ['spun nu și merg la ai mei', 'merg cu el puțin', 'tac și aștept'], corect: 'spun nu și merg la ai mei', bine: 'Bravo! Să spui nu unui adult necunoscut cere curaj. Apoi le povestești imediat părinților.', rau: 'Cu un necunoscut nu pleci nicăieri. Spui nu, te duci la adultul cu care ai venit și îi povestești tot.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că a spune unui adult înseamnă a pârî. Diferența e simplă. Pârăști când vrei să-i faci cuiva necaz. Ceri ajutor când vrei să oprești un rău sau să aperi pe cineva.', s: { obiecte: PARA } },
  { c: 'B', q: { text: 'Îi spui doamnei învățătoare că un copil mai mare îi ia zilnic gustarea colegului tău. Ce înseamnă asta?', var: ['ceri ajutor', 'pârăști'], corect: 'ceri ajutor', bine: 'Corect! Vrei să oprești un rău făcut cuiva. Asta e curaj, nu pâră.', rau: 'Nu vrei să-i faci cuiva necaz, ci să oprești un rău. Asta înseamnă să ceri ajutor.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că trebuie să rezolvi totul {singur}. O bătaie, un pericol sau un om care te sperie nu sunt treaba unui copil. Treaba ta e să te pui la adăpost și să spui unui adult de încredere.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: frica de râsete. Uneori nu facem ce e bine doar ca să nu râdă grupul de noi. Dar să spui nu unei provocări periculoase, chiar când alții te tachinează, e unul dintre cele mai mari curaje.', s: { obiecte: [{ k: 'nu', w: 'NU, e periculos.', box: true, bg: '#bbf7d0', m: 34, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Colegii te provoacă să traversezi strada printre mașini, nu pe trecere. Ce faci?', var: ['refuz și merg la trecere', 'traversez repede', 'îi provoc și eu'], corect: 'refuz și merg la trecere', bine: 'Bravo! Refuzul tău e curaj adevărat. Traversarea printre mașini ar fi fost nesăbuință.', rau: 'Printre mașini e un pericol fără rost, adică nesăbuință. Curajul e să refuzi și să mergi la trecere.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată trei pași care te ajută când ți-e frică. Respiri adânc și încet. Îți spui în gând: pot să încerc. Iar dacă e prea greu sau periculos, ceri ajutor.', s: { obiecte: TREI_PASI } },
  { c: 'B', poza: 'arata', t: 'Cine sunt adulții de încredere? Părinții, bunicii, doamna învățătoare, antrenorul, profesorul de serviciu. Gândește-te acum la doi oameni pe care i-ai putea chema oricând.', s: { obiecte: ADULTI } },
  { c: 'C', poza: 'bucuros', t: 'Eu le-aș spune mamei și doamnei învățătoare. Și mâine vreau să citesc compunerea în fața clasei.' },
  { c: 'B', q: { text: 'Îți tremură vocea înainte să citești în fața clasei. Ce faci întâi?', var: ['respir adânc', 'fug din clasă', 'renunț'], corect: 'respir adânc', bine: 'Bravo! Respirația liniștește inima. Apoi îți spui: pot să încerc.', rau: 'Primul pas e să respiri adânc și încet. Așa frica se face mai mică.' } },
  { c: 'B', poza: 'bucuros', t: 'Curajul se vede adesea în fapte mici: să chemi un coleg nou la joacă, să recunoști că n-ai învățat, să spui că nu-ți place o glumă. Fiecare face pe cineva să se simtă mai în siguranță.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată pe scurt tot ce am aflat despre curaj.', s: { obiecte: [], card: { titlu: '⭐ Curajul opus lașității', randuri: ['Curajul înseamnă să fac binele, deși mi-e frică.', 'Frica e firească: mă avertizează de pericol.', 'Lașitatea fuge de răspundere și lasă vina pe alții.', 'Nesăbuința e un pericol fără rost, nu curaj.', 'E curaj să cer ajutor unui adult de încredere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Curajul înseamnă să faci binele deși ți-e frică. Lașitatea fuge de răspundere, iar nesăbuința e un pericol fără rost.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('A fi curajos înseamnă să...', null, 'faci binele deși ți-e frică', ['nu simți frică', 'te lauzi']),
    b('Ce trăsătură morală este opusă curajului?', null, 'lașitatea', ['bunătatea', 'sinceritatea']),
    b('Frica este...', null, 'o emoție firească', ['o rușine', 'o boală'], 'Frica o simte oricine. Ne avertizează când poate fi un pericol.'),
    // mediu
    e('Să recunoști o greșeală, deși ți-e teamă, este curaj...', null, 'moral', ['fizic'], 'Curajul moral înseamnă să faci ce e drept: să spui adevărul, să aperi pe cineva.'),
    e('Să sari de pe un zid înalt, la provocarea colegilor, este...', null, 'nesăbuință', ['curaj', 'politețe']),
    e('Te-ai rătăcit de grup într-un muzeu. Ce faci?', null, 'rămân și cer ajutor', ['ies în stradă', 'mă ascund'], 'Rămâi pe loc și ceri ajutor unui angajat al muzeului. E un pas curajos.'),
    // de gândire
    e('Spui unui adult că un copil e lovit în curte. Este pârâre?', null, 'nu, cer ajutor', ['da, este pârâre'], 'Pârăști ca să faci cuiva necaz. Ceri ajutor ca să oprești un rău.'),
    e('Andrei tace, iar vina cade pe Paul. Ce ar fi fost curajos?', null, 'să recunoască', ['să tacă mai departe', 'să dea vina pe altul']),
  ];
}
