// Matematică și explorarea mediului, clasa I: Luna și anul; citim calendarul; data (ziua și luna); un an are 12 luni. Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-luna-anul', titlu: 'Luna și anul: calendarul meu', icon: '🗓️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-luna-anul-calendar'] };
export const CAPITOLE = ['Pornim', 'Luna', 'Anul', 'Data', 'Regula'];

// o pagină de calendar (SVG): luna iunie, cu 30 de zile, care începe într-o zi de luni; „cerc” = ziua încercuită
const calendar = (cerc = 0) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 250">';
  s += '<rect x="2" y="2" width="296" height="246" rx="10" fill="#fff" stroke="#334155" stroke-width="3"/><rect x="2" y="2" width="296" height="38" rx="10" fill="#ef4444"/>';
  s += '<text x="150" y="30" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fff">IUNIE</text>';
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((z, i) => (s += `<text x="${30 + i * 40}" y="62" font-size="15" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#475569'}">${z}</text>`));
  for (let d = 1; d <= 30; d++) {
    const i = (d - 1) % 7, r = Math.floor((d - 1) / 7), x = 30 + i * 40, y = 92 + r * 36;
    if (d === cerc) s += `<circle cx="${x}" cy="${y - 6}" r="16" fill="none" stroke="#2563eb" stroke-width="3"/>`;
    s += `<text x="${x}" y="${y}" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="${i >= 5 ? '#dc2626' : '#1e293b'}">${d}</text>`;
  }
  s += '</svg>';
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const CAL = (cerc) => [{ k: 'cal', img: calendar(cerc), x: 312, y: 170, m: 330, h: 275 }];

const NUME = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const LUNI = NUME.map((w, i) => ({ k: `l${i + 1}`, w, box: true, m: 22, bg: '#e0f2fe', x: [156, 312, 468][i % 3], y: 50 + Math.floor(i / 3) * 66 }));
const fara = (i) => cu(LUNI, `l${i}`, { w: '?', bg: '#fecaca' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi citim calendarul și aflăm cât durează o lună și cât durează un an.' },
  { c: 'C', poza: 'bucuros', t: 'Calendarul de pe perete are câte o pagină pentru fiecare lună!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite pagina lunii iunie. Zilele sunt numerotate în ordine, de la unu înainte. Fiecare rând este o săptămână.', s: { obiecte: CAL() } },
  { c: 'B', poza: 'arata', t: 'Pe întâi iunie este Ziua Copilului. Pe calendarul nostru, ea cade într-o zi de luni, în prima căsuță.', s: { obiecte: CAL(1) } },
  { c: 'B', q: { text: 'Câte zile are luna iunie?', rostit: 'Uită-te la ultimul număr din calendar. Câte zile are luna iunie?', var: [30, 31, 7], corect: 30, bine: 'Bravo! Ultimul număr este treizeci: iunie are treizeci de zile.', rau: 'Ultima zi din calendar este treizeci. Iunie are treizeci de zile.' }, s: { obiecte: CAL(30) } },
  { c: 'B', poza: 'arata', t: 'Lunile nu au toate la fel de multe zile. Cele mai multe au treizeci sau treizeci și una de zile. Februarie este cea mai scurtă lună.', s: { obiecte: [], creta: ['o lună: 30 sau 31 de zile', 'februarie: cea mai scurtă'], cretaY: 130 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Douăsprezece luni fac un an. Un an are cam trei sute șaizeci și cinci de zile!', s: { obiecte: LUNI, creta: ['1 an = 12 luni'], cretaY: 320 } },
  { c: 'C', poza: 'gandeste', t: 'Trei sute șaizeci și cinci? Ce multe zile!' },
  { c: 'B', q: { text: 'Ce durează mai mult?', var: ['un an', 'o lună', 'o săptămână'], corect: 'un an', bine: 'Corect! Un an are douăsprezece luni, iar o lună are mai multe săptămâni.', rau: 'O săptămână e mai scurtă decât o lună, iar douăsprezece luni fac un an. Anul durează cel mai mult.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Ce lună vine după octombrie?', var: ['noiembrie', 'septembrie', 'decembrie'], corect: 'noiembrie', bine: 'Bravo! După octombrie vine noiembrie.', rau: 'Septembrie, octombrie, noiembrie: după octombrie vine noiembrie.' }, s: { obiecte: fara(11) } },
  { c: 'B', q: { text: 'Ce lună este înainte de martie?', var: ['februarie', 'aprilie', 'ianuarie'], corect: 'februarie', bine: 'Corect! Înainte de martie este februarie.', rau: 'Ianuarie, februarie, martie: înainte de martie este februarie.' }, s: { obiecte: fara(2) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Data ne spune ziua și luna. De exemplu: douăzeci și cinci decembrie este ziua de Crăciun.', s: { obiecte: [{ k: 'cr', e: '🎄', x: 312, y: 130, m: 110 }], creta: ['25 decembrie'], cretaY: 250 } },
  { c: 'B', q: { text: 'Azi este 31 ianuarie. Ce dată va fi mâine?', rostit: 'Azi este treizeci și unu ianuarie. Ce dată va fi mâine?', var: ['1 februarie', '32 ianuarie', '1 ianuarie'], corect: '1 februarie', bine: 'Bravo! Ianuarie are treizeci și una de zile, așa că mâine începe februarie: întâi februarie.', rau: 'Ianuarie se termină în ziua de treizeci și unu. Mâine începe luna următoare: întâi februarie.' }, s: { obiecte: [{ k: 'cr', e: '📅', x: 312, y: 130, m: 110 }], creta: ['31 ianuarie → ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Ziua mea de naștere vine o singură dată pe an. Am încercuit-o în calendar!', s: { obiecte: CAL(14), creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: calendarul ne arată zilele, săptămânile și lunile anului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Luna și anul', randuri: ['O lună are cam 30 de zile.', 'Un an are 12 luni, cam 365 de zile.', 'Calendarul arată zilele fiecărei luni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un an are douăsprezece luni. O lună are cam treizeci de zile.' });
  return [
    e('Câte luni are un an?', null, 12, [7, 4]),
    e('Ce lună vine după iunie?', null, 'iulie', ['mai', 'august']),
    e('Care este cea mai scurtă lună?', null, 'februarie', ['ianuarie', 'august']),
    e('Ce durează mai puțin?', null, 'o săptămână', ['o lună', 'un an']),
    e('🎄 În ce lună este Crăciunul?', 'În ce lună este Crăciunul?', 'decembrie', ['noiembrie', 'ianuarie']),
    e('Azi este 30 aprilie. Ce lună începe mâine?', 'Azi este treizeci aprilie. Ce lună începe mâine?', 'mai', ['martie', 'iunie']),
  ];
}
