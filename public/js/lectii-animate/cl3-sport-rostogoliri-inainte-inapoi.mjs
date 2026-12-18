// Educație fizică, clasa a III-a: Rulări și rostogoliri: rularea înapoi cu palmele la urechi, rostogolirea înainte din ghemuit în stând, două rostogoliri legate și rostogolirea înapoi din ghemuit în ghemuit. Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-rostogoliri-inainte-inapoi', titlu: 'Rulări și rostogoliri înainte și înapoi', icon: '🔄', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-rostogoliri'] };
export const CAPITOLE = ['Pornim', 'Rulările', 'Rostogolirea înainte', 'Rostogolirea înapoi', 'Regula'];

const INAINTE = coloanaCuv([['i1', '1. Palmele pe saltea, în față'], ['i2', '2. Bărbia în piept'], ['i3', '3. Mă rostogolesc pe spatele rotund'], ['i4', '4. Mă ridic fără mâini']], 80, { m: 24 }, 62);
const INAPOI = coloanaCuv([['b1', '1. Ghemuit, cu spatele spre saltea'], ['b2', '2. Bărbia în piept, palmele la urechi'], ['b3', '3. Mă las pe spatele rotund'], ['b4', '4. Împing în palme, ajung ghemuit']], 80, { m: 22 }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi rostogolirea înainte din ghemuit în ghemuit. Azi o încheiem în picioare, legăm două rostogoliri și învățăm una nouă: rostogolirea înapoi.', s: { obiecte: [{ k: 'd', e: '🔄', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Rostogolirile se fac doar pe saltea, la sală, după încălzirea gâtului, a spatelui și a încheieturilor mâinilor. Profesorul ne ajută la fiecare încercare. Acasă nu le facem, nici pe pat, nici pe covor.', s: { obiecte: [{ k: 'salt', w: 'doar pe saltea, cu profesorul', box: true, m: 28, x: 312, y: 150, bg: '#bbf7d0' }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să încălzim și încheieturile mâinilor?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că la rostogoliri împingem în palme. Rotim încheieturile și le întindem ușor, ca să fie pregătite pentru efort.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rulările ne pregătesc. Rularea înapoi: din ghemuit, cu bărbia în piept, ne lăsăm pe spatele rotund până pe omoplați și revenim. Lucrul nou: palmele vin lângă urechi, cu degetele spre umeri, ca o tavă.', s: { obiecte: [{ k: 'rul', e: '🙌', x: 312, y: 150, m: 110, l: 'palmele lângă urechi' }] } },
  { c: 'B', poza: 'arata', t: 'Palmele de lângă urechi ne vor împinge la rostogolirea înapoi, ca gâtul să nu ducă greutatea corpului. De aceea le exersăm întâi la rulare, de mai multe ori.' },
  { c: 'B', q: { text: 'Unde stau palmele la rularea înapoi?', var: ['lângă urechi', 'pe genunchi', 'pe saltea, în față'], corect: 'lângă urechi', bine: 'Bravo! Lângă urechi, cu degetele spre umeri.', rau: 'Palmele stau lângă urechi, cu degetele spre umeri, gata să împingă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în stând: palmele pe saltea, în fața tălpilor, bărbia în piept, împingem din picioare și ne rostogolim pe spatele rotund.', s: { obiecte: INAINTE } },
  { c: 'B', poza: 'arata', t: 'La final, apucăm scurt gambele, apoi ducem brațele înainte și ne ridicăm în picioare fără să ne sprijinim pe palme. Încheiem cu salutul gimnastului: drepți, cu brațele sus.', s: { obiecte: cu(INAINTE, 'i4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Două rostogoliri legate: după prima rămânem în ghemuit, punem din nou palmele pe saltea și pornim imediat a doua. Saltelele stau lipite una de alta, fără goluri între ele.' },
  { c: 'B', q: { text: 'Cum ne ridicăm la finalul rostogolirii înainte în stând?', var: ['fără sprijin pe palme', 'cu palmele pe saltea', 'pe genunchi'], corect: 'fără sprijin pe palme', bine: 'Bravo! Brațele merg înainte, iar noi ne ridicăm în picioare.', rau: 'Ne ridicăm fără să ne sprijinim pe palme, cu brațele duse înainte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din ghemuit în ghemuit: stăm ghemuit la capătul saltelei, cu spatele spre ea. Bărbia stă în piept, iar palmele lângă urechi. Ne lăsăm pe spatele rotund.', s: { obiecte: INAPOI } },
  { c: 'B', poza: 'arata', t: 'Când picioarele trec peste cap, împingem puternic în palme, ca să ridicăm capul de pe saltea. Genunchii rămân la piept, iar noi ajungem din nou în ghemuit.', s: { obiecte: cu(INAPOI, 'b4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Mi se pare grea. Dacă mă blochez pe spate?' },
  { c: 'B', poza: 'arata', t: 'E normal la început. Profesorul te ajută ridicându-te ușor de bazin. Uneori se învață pe o saltea așezată pe o pantă mică: acolo rostogolirea înapoi coboară la vale și devine mai ușoară.' },
  { c: 'B', q: { text: 'Ce facem când picioarele trec peste cap la rostogolirea înapoi?', var: ['împingem în palme', 'ridicăm bărbia', 'întindem picioarele'], corect: 'împingem în palme', bine: 'Corect! Împingerea în palme ridică capul de pe saltea.', rau: 'Împingem puternic în palme, ca gâtul să nu ducă greutatea corpului.' } },
  { c: 'B', q: { text: 'Unde stă bărbia la ambele rostogoliri?', var: ['în piept', 'sus, spre tavan', 'într-o parte'], corect: 'în piept', bine: 'Bravo! Bărbia în piept ne apără gâtul și ne face spatele rotund.', rau: 'Bărbia stă lipită în piept la ambele rostogoliri.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: înainte rostogolim cu palmele în față și ne ridicăm fără mâini, înapoi rostogolim cu palmele lângă urechi și împingem în ele. Bărbia stă mereu în piept, iar rostogolirile se fac doar pe saltea, cu profesorul.', s: { obiecte: [], card: { titlu: '⭐ Rostogoliri înainte și înapoi', randuri: ['Doar pe saltea, cu profesorul', 'Bărbia mereu în piept', 'Înainte: mă ridic fără mâini', 'Înapoi: palmele la urechi, împing', 'Spatele rotund, ca o minge'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rostogolirile se fac doar pe saltea, cu profesorul. Bărbia stă în piept. La rostogolirea înainte palmele sunt în față, iar la cea înapoi palmele stau lângă urechi și împingem în ele.' });
  return [
    e('Înainte de rostogoliri încălzim gâtul, spatele și...', null, 'încheieturile mâinilor', ['urechile', 'unghiile']),
    e('La rostogolirea înapoi, palmele stau...', null, 'lângă urechi', ['pe genunchi', 'la spate']),
    e('La orice rostogolire, bărbia stă...', null, 'în piept', ['sus', 'într-o parte']),
    e('Rostogolirea înainte din ghemuit în stând se termină...', null, 'în picioare', ['culcat', 'pe genunchi']),
    e('O saltea pe o pantă mică ne ajută la rostogolirea...', null, 'înapoi', ['laterală', 'pe pat']),
    e('🛏️ Exersăm rostogoliri acasă, pe pat?', 'Exersăm rostogoliri acasă, pe pat?', 'nu', ['da', 'doar seara']),
  ];
}
