// Limba și literatura română, clasa a III-a: cuvintele-cheie ale unui text – cele mai importante cuvinte, fără
// care textul nu se înțelege; cum le găsim (despre cine/ce e vorba, ce face, unde, de ce; cuvintele mici ca
// „și”, „în”, „pe” nu sunt cheie); la ce ne ajută: notițe, ținut minte, povestit, alegerea titlului.
// Text informativ original: „Veverița” (fapte reale: scorbura, adună și ascunde alune și ghinde, din cele
// uitate cresc copaci noi). Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cuvinte-cheie', titlu: 'Cuvintele-cheie ale unui text', icon: '🔑', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cuvinte-cheie'] };
export const CAPITOLE = ['Pornim', 'Ce sunt', 'Cum le găsim', 'La ce ne ajută', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Veverița', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Veverița trăiește în pădure, în scorburi.'],
    ['r1', 'Toamna adună alune și ghinde.'],
    ['r2', 'Le ascunde în pământ, pentru iarnă.'],
    ['r3', 'Uneori uită unde le-a pus.'],
    ['r4', 'Din ele cresc apoi copaci noi.'],
  ], 95, { m: 19 }, 54),
];
const FARA_CHEIE = [
  { k: 'titlu', w: '…', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', '… … în …, în … .'],
    ['r1', '… … … și … .'],
    ['r2', 'Le … în …, pentru … .'],
  ], 110, { m: 22 }, 70),
];
const CHEI = [
  ...randCuv([['k1', 'veverița'], ['k2', 'pădure'], ['k3', 'scorburi']], 90, { m: 22, bg: '#fde68a' }),
  ...randCuv([['k4', 'adună alune'], ['k5', 'ascunde'], ['k6', 'iarnă']], 190, { m: 22, bg: '#fde68a' }),
  ...randCuv([['k7', 'uită'], ['k8', 'copaci noi']], 290, { m: 22, bg: '#fde68a' }),
];
const NOTITE = [
  { k: 'tit', w: 'Notițele mele', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 50 },
  ...coloanaCuv([
    ['n1', 'veverița: pădure, scorburi'],
    ['n2', 'toamna: adună, ascunde'],
    ['n3', 'uită: cresc copaci noi'],
  ], 140, { m: 22, bg: '#fef3c7' }, 80),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi căutăm cheile unui text: cuvintele-cheie.' },
  { c: 'C', poza: 'gandeste', t: 'Chei? Deschidem ceva cu ele?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Deschidem înțelesul textului. Ascultă textul Veverița. Veverița trăiește în pădure, în scorburi. Toamna adună alune și ghinde. Le ascunde în pământ, pentru iarnă. Uneori uită unde le-a pus. Din ele cresc apoi copaci noi.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Deci veverița plantează păduri fără să știe!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvintele-cheie sunt cele mai importante cuvinte din text. Uite ce se întâmplă dacă le ascundem.', s: { obiecte: FARA_CHEIE } },
  { c: 'C', poza: 'gandeste', t: 'Nu mai înțeleg nimic! Au rămas doar cuvinte mici.' },
  { c: 'B', poza: 'arata', t: 'Acum invers: păstrăm doar cuvintele-cheie. Veverița, pădure, scorburi, adună alune, ascunde, iarnă, uită, copaci noi. Textul se înțelege aproape tot!', s: { obiecte: CHEI } },
  { c: 'B', q: { text: 'Care este cuvânt-cheie în primul rând?', rostit: null, var: ['veverița', 'în', 'și'], corect: 'veverița', bine: 'Bravo! Textul este despre veveriță. Fără acest cuvânt, nu am ști despre cine e vorba.', rau: 'Cuvintele mici ca în și și nu sunt cheie. Cuvântul-cheie este veverița.' }, s: { obiecte: cu(TEXT, 'r0', { lumina: true, bg: '#fde68a' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum le găsim? Ne întrebăm: despre cine sau despre ce e textul? Ce face? Unde? Când? De ce? Cuvintele care răspund sunt, de obicei, cuvinte-cheie.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Toamna adună alune și ghinde. Care cuvânt NU este cuvânt-cheie?', rostit: 'Toamna adună alune și ghinde. Care cuvânt nu este cuvânt-cheie?', var: ['și', 'alune', 'adună'], corect: 'și', bine: 'Corect! Și doar leagă cuvintele. Adună și alune ne spun ce face veverița.', rau: 'Și este un cuvânt mic, de legătură. Adună și alune sunt cuvinte-cheie.' }, s: { obiecte: cu(TEXT, 'r1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'De ce ascunde veverița alunele? Ce cuvânt-cheie răspunde?', rostit: null, var: ['iarnă', 'pământ', 'le'], corect: 'iarnă', bine: 'Bravo! Le ascunde pentru iarnă, când nu găsește hrană.', rau: 'Al treilea rând spune: pentru iarnă. Iarnă este cuvântul-cheie care răspunde la de ce.' }, s: { obiecte: cu(TEXT, 'r2', { lumina: true, bg: '#fde68a' }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvintele-cheie ne ajută să facem notițe. Nu copiem tot textul, ci scriem doar cuvintele importante.', s: { obiecte: NOTITE } },
  { c: 'C', poza: 'bucuros', t: 'Cu notițele astea pot povesti tot textul, chiar dacă închid cartea!' },
  { c: 'B', poza: 'arata', t: 'Așa este! Cuvintele-cheie ne ajută să ținem minte, să povestim și să găsim repede un răspuns în text. Ne ajută și să alegem un titlu.', s: { obiecte: CHEI } },
  { c: 'B', q: { text: 'Ce titlu nou s-ar potrivi, după cuvintele-cheie?', rostit: null, var: ['Veverița grădinar', 'Iepurele fricos', 'Vacanța la mare'], corect: 'Veverița grădinar', bine: 'Perfect! Veverița ascunde alune, iar din ele cresc copaci, ca la un grădinar.', rau: 'Cuvintele-cheie vorbesc despre veveriță și copaci noi. Titlul potrivit: Veverița grădinar.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce sunt cuvintele-cheie.', s: { obiecte: [], card: { titlu: '⭐ Cuvintele-cheie', randuri: ['Sunt cele mai importante cuvinte din text.', 'Răspund la întrebările: cine, ce face, unde, când, de ce.', 'Cuvintele mici, ca și, în, pe, nu sunt cheie.', 'Ne ajută să facem notițe, să povestim, să alegem un titlu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuvintele-cheie sunt cele mai importante: fără ele textul nu se înțelege.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce sunt cuvintele-cheie?', null, 'cele mai importante cuvinte', ['cele mai lungi cuvinte', 'primele cuvinte']),
    e('Albina culege nectar din flori. Care este cuvânt-cheie?', null, 'nectar', ['din']),
    e('Ploaia udă câmpul și grădina. Care NU este cuvânt-cheie?', 'Ploaia udă câmpul și grădina. Care nu este cuvânt-cheie?', 'și', ['ploaia', 'câmpul'], 'Cuvintele mici, de legătură, nu sunt cheie.'),
    e('Cuvintele-cheie sunt: furnică, grăunțe, mușuroi, iarnă. Despre ce este textul?', null, 'o furnică harnică', ['un pește', 'o vacanță']),
    e('Ursul doarme toată iarna în bârlog. Ce cuvânt-cheie arată locul?', null, 'bârlog', ['iarna', 'toată']),
    e('La ce ne ajută cuvintele-cheie?', null, 'să facem notițe', ['să scriem mai urât', 'să uităm textul']),
  ];
}
