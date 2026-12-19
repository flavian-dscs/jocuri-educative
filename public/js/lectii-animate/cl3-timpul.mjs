// Matematică, clasa a III-a: Ziua, săptămâna, luna, anul; data scrisă cu cifre; calcule cu săptămâni și ani; linia timpului (ordonăm evenimente); deceniul și secolul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-timpul', titlu: 'Linia timpului: zile, săptămâni, ani', icon: '📅', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-zi-saptamana-an'] };
export const CAPITOLE = ['Pornim', 'Zile, luni, ani', 'Linia timpului', 'Decenii și secole', 'Regula'];

// linia timpului Anei: anii 2017–2026, cu evenimentele ei deasupra
const AN0 = 2017, X0 = 60, PAS = 56;
const xAn = (an) => X0 + (an - AN0) * PAS;
const LINIA = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 624 80"><line x1="30" y1="30" x2="600" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="600,20 618,30 600,40" fill="#fff8dc"/>${Array.from({ length: 10 }, (_, i) => `<line x1="${X0 + i * PAS}" y1="18" x2="${X0 + i * PAS}" y2="42" stroke="#fff8dc" stroke-width="3"/><text x="${X0 + i * PAS}" y="66" font-size="15" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">${AN0 + i}</text>`).join('')}</svg>`)}`;
const linia = { k: 'linia', img: LINIA, x: 312, y: 290, m: 624, h: 80 };
const EV = [['nastere', '👶', 2017, 'se naște'], ['gradinita', '🧸', 2020, 'grădinița'], ['scoala', '🎒', 2023, 'școala'], ['cls3', '🏫', 2026, 'a III-a']];
const evenimente = (lista = EV.map((x) => x[0]), lum = []) => EV.filter(([k]) => lista.includes(k)).flatMap(([k, e, an, l]) => [{ k, e, m: 54, x: xAn(an), y: 200, l, lumina: lum.includes(k) }, { k: `${k}-s`, w: '│', m: 28, c: '#fde68a', x: xAn(an), y: 255 }]);
const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi călătorim prin timp! Așezăm întâmplări în ordine pe o linie a timpului și socotim cu zile, săptămâni și ani.' },
  { c: 'C', poza: 'gandeste', t: 'Călătorim prin timp? Ca într-o mașină a timpului?', s: { obiecte: [{ k: 'cal', e: '⏳', m: 120, x: 312, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Aproape! Mai întâi, să ne amintim unitățile. O săptămână are șapte zile. Un an are douăsprezece luni și trei sute șaizeci și cinci de zile. O dată la patru ani vine un an bisect, cu trei sute șaizeci și șase de zile.', s: { obiecte: [], creta: ['1 săptămână = 7 zile', '1 an = 12 luni', '1 an = 365 sau 366 de zile'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Când scriem data, punem ziua, luna și anul. Douăzeci și cinci decembrie, două mii douăzeci și șase, se poate scrie și numai cu cifre, cu puncte între ele. Decembrie este luna a douăsprezecea.', s: { obiecte: [et('d1', '25 decembrie 2026', 312, 130, '#bfdbfe', 32), et('d2', '25.12.2026', 312, 230, '#fde68a', 44)], creta: [] } },
  { c: 'B', q: { text: 'Data 10.03.2026. Ce lună este?', rostit: 'Pe tablă este o dată scrisă cu cifre. Numărul din mijloc este trei. Ce lună este?', var: ['martie', 'mai', 'octombrie'], corect: 'martie', bine: 'Bravo! A treia lună a anului este martie.', rau: 'Numărul din mijloc arată luna. Luna a treia: ianuarie, februarie, martie.' }, s: { obiecte: [et('d2', '10.03.2026', 312, 170, '#fde68a', 48)] } },
  { c: 'B', poza: 'arata', t: 'Săptămânile se socotesc ușor, cu tabla înmulțirii cu șapte. Două săptămâni au paisprezece zile. Trei săptămâni au douăzeci și una de zile.', s: { obiecte: [], creta: ['2 săptămâni = 2 × 7 = 14 zile', '3 săptămâni = 3 × 7 = 21 de zile'], cretaY: 140 } },
  { c: 'B', q: { text: 'Tabăra durează 2 săptămâni. Câte zile are?', rostit: 'Tabăra de vară durează două săptămâni. Câte zile are?', var: [14, 12, 9], corect: 14, bine: 'Corect! Două ori șapte fac paisprezece zile.', rau: 'O săptămână are șapte zile. Două săptămâni: două ori șapte fac paisprezece.' }, s: { creta: ['2 × 7 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Linia timpului este o dreaptă pe care așezăm întâmplările în ordinea în care s-au petrecut. Cele mai vechi stau în stânga, cele mai noi în dreapta, spre vârful săgeții.', s: { obiecte: [linia], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Iată linia timpului Anei. S-a născut în două mii șaptesprezece, a mers la grădiniță în două mii douăzeci, la școală în două mii douăzeci și trei, iar acum este în clasa a treia.', s: { obiecte: [linia, ...evenimente()] } },
  { c: 'B', q: { text: 'Ana s-a născut în 2017 și a mers la școală în 2023. Câți ani avea?', rostit: 'Ana s-a născut în două mii șaptesprezece și a mers la școală în două mii douăzeci și trei. Câți ani avea atunci?', var: [6, 7, 5], corect: 6, bine: 'Bravo! Două mii douăzeci și trei minus două mii șaptesprezece fac șase ani.', rau: 'Scădem anii: două mii douăzeci și trei minus două mii șaptesprezece fac șase. Avea șase ani.' }, s: { obiecte: [linia, ...evenimente(undefined, ['nastere', 'scoala'])], creta: ['2023 - 2017 = ?'], cretaY: 40 } },
  { c: 'C', poza: 'gandeste', t: 'Cum îmi dau seama ce s-a întâmplat mai întâi, doar privind linia?', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce e mai la stânga s-a întâmplat mai devreme. Grădinița e la stânga școlii, deci a fost înainte de școală. Ce e mai la dreapta s-a întâmplat mai târziu.', s: { obiecte: [linia, ...evenimente(undefined, ['gradinita']), et('st', '← mai devreme', 150, 70, '#bfdbfe', 24), et('dr', 'mai târziu →', 474, 70, '#fde68a', 24)], creta: [] } },
  { c: 'B', q: { text: 'Care întâmplare este cea mai recentă?', var: ['clasa a III-a', 'grădinița', 'nașterea'], corect: 'clasa a III-a', bine: 'Corect! Clasa a treia este cea mai la dreapta: s-a întâmplat cel mai de curând.', rau: 'Cea mai recentă întâmplare este cea mai la dreapta pe linie: clasa a treia.' }, s: { obiecte: [linia, ...evenimente()], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru perioade lungi avem unități mari. Zece ani formează un deceniu. O sută de ani formează un secol. Bunicii de șaptezeci de ani au trăit șapte decenii!', s: { obiecte: [{ k: 'bunici', e: '👵👴', m: 80, x: 312, y: 120 }], creta: ['1 deceniu = 10 ani', '1 secol = 100 de ani'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câți ani are un deceniu?', var: [10, 100, 12], corect: 10, bine: 'Bravo! Un deceniu are zece ani.', rau: 'Un deceniu are zece ani. Un secol are o sută de ani.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să-mi fac și eu linia timpului, cu toate întâmplările mele, de când m-am născut până azi!', s: { obiecte: [], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unitățile de timp și linia timpului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Timpul', randuri: ['Săptămâna: 7 zile. Anul: 12 luni, 365 sau 366 de zile.', 'Data: ziua, luna și anul.', 'Pe linia timpului: întâi ce e vechi, apoi ce e nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Săptămâna: 7 zile. Anul: 12 luni, 365 sau 366 de zile. Deceniul: 10 ani. Secolul: 100 de ani.' });
  return [
    e('Câte zile au 3 săptămâni?', 'Câte zile au trei săptămâni?', 21, [10, 14]),
    e('Câte luni are un an?', null, 12, [10, 7]),
    e('Câte zile are un an bisect?', null, 366, [365, 360]),
    e('Pe linia timpului, întâmplările mai vechi sunt…', 'Unde sunt, pe linia timpului, întâmplările mai vechi?', 'în stânga', ['în dreapta', 'sus']),
    e('Mihai s-a născut în 2018. Câți ani împlinește în 2026?', 'Mihai s-a născut în două mii optsprezece. Câți ani împlinește în două mii douăzeci și șase?', 8, [9, 7]),
    e('Câți ani are un secol?', null, 100, [10, 1000]),
  ];
}
