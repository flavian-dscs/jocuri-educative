// Limba și literatura română, clasa a III-a: personajele unei povestiri – de unde aflăm cum este un personaj:
// ce spune direct povestitorul, vorbele personajului, faptele lui, ce spun alții despre el; comparăm două
// personaje (asemănări și deosebiri); personajul se poate schimba. Merge mai departe de cl2-personajele.
// Text original: „Fulger și Pufi”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-personajele', titlu: 'Personajele: cum le cunoaștem mai bine', icon: '🐇', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-personajele'] };
export const CAPITOLE = ['Pornim', 'Povestitorul ne spune', 'Vorbe și fapte', 'Comparăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Fulger și Pufi', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Iepurașii Fulger și Pufi locuiau sub un stejar.'],
    ['r1', 'Fulger era iute și vorbăreț, iar Pufi, mic și tăcut.'],
    ['r2', 'Într-o zi, Fulger a strigat: Sunt cel mai rapid din pădure!'],
    ['r3', 'A pornit în fugă și a uitat de fratele lui.'],
    ['r4', 'Pufi a zărit o vulpe și l-a strigat pe Fulger să se ascundă.'],
    ['r5', 'Fulger i-a spus: Mulțumesc, frățioare! Tu ești cel mai atent.'],
  ], 85, { m: 16 }, 48),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const SURSE = [
  { k: 's1', w: 'ce spune povestitorul', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 120 },
  { k: 's2', w: 'vorbele personajului', box: true, bg: '#bfdbfe', m: 20, x: 454, y: 120 },
  { k: 's3', w: 'faptele lui', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 260 },
  { k: 's4', w: 'ce spun alții despre el', box: true, bg: '#bfdbfe', m: 20, x: 454, y: 260 },
];
const COMPARAM = [
  { k: 'f', e: '🐇', l: 'Fulger', x: 150, y: 70, m: 70 },
  { k: 'p', e: '🐰', l: 'Pufi', x: 474, y: 70, m: 70 },
  { k: 'as', w: 'La fel: iepuri, frați, locuiesc sub stejar', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 200 },
  { k: 'd1', w: 'iute, vorbăreț, lăudăros', box: true, bg: '#fecaca', m: 20, x: 150, y: 310 },
  { k: 'd2', w: 'mic, tăcut, atent', box: true, bg: '#fecaca', m: 20, x: 474, y: 310 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că personajele se cunosc după fapte. Azi aflăm toate drumurile prin care textul ne arată cum este un personaj.' },
  { c: 'C', poza: 'gandeste', t: 'Mai sunt și alte drumuri, nu doar faptele?' },
  { c: 'B', poza: 'arata', t: 'Încă trei! Ascultă: Fulger și Pufi. Iepurașii Fulger și Pufi locuiau sub un stejar. Fulger era iute și vorbăreț, iar Pufi, mic și tăcut. Într-o zi, Fulger a strigat: Sunt cel mai rapid din pădure! A pornit în fugă și a uitat de fratele lui. Pufi a zărit o vulpe și l-a strigat pe Fulger să se ascundă. Fulger i-a spus: Mulțumesc, frățioare! Tu ești cel mai atent.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Pufi e mic, dar l-a salvat pe fratele lui!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată cele patru drumuri: ce ne spune povestitorul, vorbele personajului, faptele lui și ce spun alții despre el.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Primul drum este cel mai scurt. Povestitorul ne spune direct: Fulger era iute și vorbăreț, iar Pufi, mic și tăcut.', s: { obiecte: lumina('r1') } },
  { c: 'B', q: { text: 'Ce ne spune direct povestitorul despre Pufi?', rostit: null, var: ['e mic și tăcut', 'e lăudăros', 'e leneș'], corect: 'e mic și tăcut', bine: 'Bravo! Al doilea rând ne spune direct cum este Pufi.', rau: 'Citește al doilea rând: Pufi era mic și tăcut.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea drum: vorbele personajului. Fulger strigă: Sunt cel mai rapid din pădure! Cine se laudă singur că e cel mai bun este lăudăros.', s: { obiecte: lumina('r2') } },
  { c: 'B', q: { text: 'Fulger pleacă în fugă și uită de fratele lui. Ce ne arată fapta?', rostit: null, var: ['e neatent', 'e harnic', 'e darnic'], corect: 'e neatent', bine: 'Corect! A fugit fără să se uite în urmă, la fratele lui.', rau: 'Cine uită de fratele lui mai mic este neatent.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', poza: 'arata', t: 'Al treilea drum: faptele. Pufi vede vulpea și îl strigă pe fratele lui, deși putea să se ascundă doar el. Fapta ne arată că e grijuliu și curajos.', s: { obiecte: lumina('r4') } },
  { c: 'B', q: { text: 'Al patrulea drum: ce spun alții. Din ce aflăm că Pufi este atent?', rostit: null, var: ['din vorbele lui Fulger', 'din titlu', 'din culoarea blănii'], corect: 'din vorbele lui Fulger', bine: 'Bravo! Fulger îi spune: Tu ești cel mai atent.', rau: 'Ultimul rând: Fulger îi spune lui Pufi că este cel mai atent.' }, s: { obiecte: lumina('r5') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum comparăm cele două personaje. Prin ce se aseamănă și prin ce se deosebesc?', s: { obiecte: COMPARAM } },
  { c: 'C', poza: 'gandeste', t: 'Sunt frați și seamănă la înfățișare, dar se poartă foarte diferit!' },
  { c: 'B', q: { text: 'Prin ce se aseamănă Fulger și Pufi?', rostit: null, var: ['sunt frați', 'sunt tăcuți', 'sunt lăudăroși'], corect: 'sunt frați', bine: 'Bravo! Sunt frați, iepuri, și locuiesc sub același stejar.', rau: 'Asemănarea: amândoi sunt iepuri și frați. La purtare se deosebesc.' }, s: { obiecte: cu(COMPARAM, 'as', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un personaj se poate și schimba. La început, Fulger se lăuda. La sfârșit, își recunoaște greșeala și îi mulțumește fratelui.', s: { obiecte: lumina(['r2', 'r5']) } },
  { c: 'B', q: { text: 'Cum se arată Fulger la sfârșit?', rostit: null, var: ['recunoscător', 'lăudăros', 'supărat'], corect: 'recunoscător', bine: 'Perfect! Îi mulțumește lui Pufi: este recunoscător.', rau: 'Fulger spune: Mulțumesc, frățioare! Asta arată că este recunoscător.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cunoaștem un personaj.', s: { obiecte: [], card: { titlu: '⭐ Cum cunoaștem un personaj', randuri: ['Din ce ne spune povestitorul.', 'Din vorbele și din faptele lui.', 'Din ce spun alții despre el.', 'Comparăm personajele: asemănări și deosebiri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Aflăm cum este un personaj din ce spune povestitorul, din vorbele și faptele lui și din ce spun alții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Bunicul era harnic. De unde aflăm cum este bunicul?', null, 'ne spune povestitorul', ['din faptele lui', 'din titlu']),
    e('Ana spune mereu: Eu știu cel mai bine! Cum este Ana?', null, 'lăudăroasă', ['modestă', 'tăcută']),
    e('Mihai și-a împărțit sandvișul cu un coleg. Cum este Mihai?', null, 'darnic', ['lacom', 'leneș']),
    e('Vulpea l-a păcălit pe corb ca să-i ia brânza. Cum este vulpea?', null, 'vicleană', ['sinceră', 'fricoasă']),
    e('Ce căutăm când comparăm două personaje?', null, 'asemănări și deosebiri', ['numărul paginii', 'titlul cărții']),
    e('Doamna învățătoare spune: Elena e cea mai răbdătoare. Din ce aflăm?', null, 'din ce spun alții', ['din vorbele Elenei', 'din faptele Elenei']),
  ];
}
