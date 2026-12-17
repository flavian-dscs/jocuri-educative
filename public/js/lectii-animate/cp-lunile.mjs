// Matematică și explorarea mediului, clasa pregătitoare: Lunile anului (denumire, ordonare). Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cp-lunile', titlu: 'Lunile anului', icon: '🗓️', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-lunile-anului'] };
export const CAPITOLE = ['Pornim', 'Cele 12 luni', 'Zile importante', 'Regula'];

const NUME = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const CULORI = ['#bfdbfe', '#bfdbfe', '#bbf7d0', '#bbf7d0', '#bbf7d0', '#fde68a', '#fde68a', '#fde68a', '#fed7aa', '#fed7aa', '#fed7aa', '#bfdbfe'];
const LUNI = NUME.map((w, i) => ({ k: `l${i + 1}`, w, box: true, m: 22, bg: CULORI[i], x: [156, 312, 468][i % 3], y: 60 + Math.floor(i / 3) * 72 }));
const fara = (i) => cu(LUNI, `l${i}`, { w: '?', bg: '#fecaca' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm lunile anului. Un an are douăsprezece luni.' },
  { c: 'C', poza: 'gandeste', t: 'Douăsprezece? Mai multe decât zilele săptămânii!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Anul începe cu ianuarie. Hai să spunem lunile în ordine: ianuarie, februarie, martie, aprilie, mai, iunie.', s: { obiecte: LUNI.slice(0, 6) } },
  { c: 'B', poza: 'arata', t: 'Apoi: iulie, august, septembrie, octombrie, noiembrie și decembrie. Decembrie este ultima lună a anului.', s: { obiecte: LUNI } },
  { c: 'B', q: { text: 'Câte luni are un an?', var: [7, 10, 12], corect: 12, bine: 'Bravo! Un an are douăsprezece luni.', rau: 'Numără lunile de pe tablă: sunt douăsprezece.' } },
  { c: 'B', q: { text: 'Care este prima lună a anului?', var: ['ianuarie', 'martie', 'decembrie'], corect: 'ianuarie', bine: 'Corect! Anul începe cu ianuarie.', rau: 'Anul începe cu ianuarie și se termină cu decembrie.' }, s: { obiecte: fara(1) } },
  { c: 'B', q: { text: 'Ce lună vine după martie?', var: ['aprilie', 'februarie', 'mai'], corect: 'aprilie', bine: 'Perfect! După martie vine aprilie.', rau: 'Martie, aprilie, mai: după martie vine aprilie.' }, s: { obiecte: fara(4) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare lună are zile importante. Pe întâi iunie este Ziua Copilului. În septembrie începe școala. În decembrie vine Moș Crăciun.', s: { obiecte: cu(LUNI, ['l6', 'l9', 'l12'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Culorile de pe tablă arată anotimpurile: albastru pentru iarnă, verde pentru primăvară, galben pentru vară și portocaliu pentru toamnă.', s: { obiecte: LUNI } },
  { c: 'C', poza: 'bucuros', t: 'Ziua mea e în mai, când înflorește liliacul!' },
  { c: 'B', q: { text: '🎒 În ce lună începe școala?', rostit: 'În ce lună începe școala?', var: ['septembrie', 'iulie', 'ianuarie'], corect: 'septembrie', bine: 'Bravo! Școala începe în septembrie.', rau: 'Școala începe toamna, în septembrie.' }, s: { obiecte: [{ k: 'd', e: '🎒', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: anul are douăsprezece luni. Prima este ianuarie, ultima este decembrie.', s: { obiecte: [], card: { titlu: '⭐ Lunile anului', randuri: ['12 luni: ianuarie … decembrie', 'Prima: ianuarie. Ultima: decembrie.', 'Septembrie: începe școala'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ianuarie, februarie, martie, aprilie, mai, iunie, iulie, august, septembrie, octombrie, noiembrie, decembrie.' });
  return [
    e('Ce lună vine după ianuarie?', null, 'februarie', ['martie', 'decembrie']),
    e('Ce lună vine înainte de iunie?', null, 'mai', ['iulie', 'aprilie']),
    e('Care este ultima lună a anului?', null, 'decembrie', ['noiembrie', 'ianuarie']),
    e('🎄 În ce lună sărbătorim Crăciunul?', 'În ce lună sărbătorim Crăciunul?', 'decembrie', ['mai', 'august']),
    e('Câte luni are un an?', null, 12, [7, 30]),
    e('🧒 Ziua Copilului este pe 1 …', 'Ziua Copilului este pe întâi... în ce lună?', 'iunie', ['martie', 'octombrie']),
  ];
}
