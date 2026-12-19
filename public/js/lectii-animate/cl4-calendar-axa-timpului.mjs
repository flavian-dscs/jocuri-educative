// Matematică, clasa a IV-a: Calendarul și axa timpului – pagina de calendar (zilele săptămânii pe coloane, rândurile
// = săptămâni; pe aceeași coloană data crește cu 7), ziua săptămânii pentru o dată, anul bisect (se împarte exact la 4),
// intervale în zile în aceeași lună și dintr-o lună în alta (întâi până la sfârșitul lunii); axa timpului cu secole:
// ordonăm evenimente din istoria României (1600, 1859, 1918, 2007) și socotim anii dintre ele. Pas înainte față de
// cl3-timpul (unitățile și linia timpului). Zilele săptămânii verificate cu Date (martie 2027 începe luni). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-calendar-axa-timpului', titlu: 'Calendarul și axa timpului', icon: '🗓️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-calendar-axa-timpului'] };
export const CAPITOLE = ['Pornim', 'Pagina de calendar', 'Intervale de timp', 'Axa timpului', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

// pagina de calendar: start = coloana zilei de 1 (0 = luni); lum = zilele colorate; col = coloana colorată
const ZILE = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
const CW = 56, CH = 36, CY = 72;
const pagina = (luna, start, zile, lum = [], col = -1) => {
  const randuri = Math.ceil((start + zile) / 7), W = 7 * CW + 8, H = CY + randuri * CH + 8;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="10" fill="#fffbea" stroke="#94a3b8" stroke-width="2"/>${txt(W / 2, 30, luna, 22)}`;
  ZILE.forEach((z, c) => (s += txt(4 + c * CW + CW / 2, CY - 12, z, 16, c >= 5 ? '#dc2626' : '#475569')));
  for (let d = 1; d <= zile; d++) {
    const i = start + d - 1, r = Math.floor(i / 7), c = i % 7;
    const fill = lum.includes(d) ? '#fbbf24' : c === col ? '#bfdbfe' : '#ffffff';
    s += `<rect x="${4 + c * CW}" y="${CY + r * CH}" width="${CW}" height="${CH}" fill="${fill}" stroke="#cbd5e1" stroke-width="1.5"/>${txt(4 + c * CW + CW / 2, CY + r * CH + 25, d, 18, c >= 5 ? '#dc2626' : '#1f2937')}`;
  }
  return { img: svg(s, W, H), W, H };
};
// martie 2027 începe luni și are 31 de zile
const martie = (lum, col) => {
  const p = pagina('MARTIE 2027', 0, 31, lum, col), m = 360;
  return { k: 'cal', img: p.img, x: 200, y: 150, m, h: Math.round((m * p.H) / p.W) };
};
const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });

// axa timpului: 1600 – 2100, din sută în sută (fiecare spațiu = un secol)
const AN0 = 1600, X0 = 70, PAS = 96;
const xAn = (an) => Math.round(X0 + ((an - AN0) / 100) * PAS);
const AXA = svg(`<line x1="20" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,20 622,30 604,40" fill="#fff8dc"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 68, AN0 + i * 100, 17, '#fde68a')}`).join('')}`, 624, 80);
const axa = { k: 'axa', img: AXA, x: 312, y: 300, m: 624, h: 80 };
// evenimentele: [cheie, emoji, an, nume]; deasupra axei stă emoji-ul cu anul, iar sus, legenda
const EV = [['mihai', '👑', 1600, 'Mihai Viteazul'], ['cuza', '🤝', 1859, 'Unirea Principatelor'], ['unire', '🇷🇴', 1918, 'Marea Unire'], ['ue', '🇪🇺', 2007, 'Uniunea Europeană']];
const evenimente = (lum = [], legenda = false) => EV.flatMap(([k, e, an, nume], i) => [
  { k, e, m: 40, l: String(an), x: xAn(an), y: 212, lumina: lum.includes(k) },
  { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x: xAn(an), y: 266 },
  ...(legenda ? [{ k: `${k}-lg`, w: `${e} ${an} · ${nume}`, box: true, bg: '#fffbea', m: 17, x: i % 2 ? 460 : 165, y: i < 2 ? 50 : 105 }] : []),
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim detectivi ai timpului. Cu ajutorul calendarului aflăm în ce zi a săptămânii pică o dată și câte zile trec între două date. Apoi așezăm mari întâmplări din istorie pe axa timpului.', s: { obiecte: [{ k: 'cal0', e: '🗓️', m: 110, x: 250, y: 160 }, { k: 'lupa', e: '🔍', m: 90, x: 390, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu tai în fiecare seară câte o zi din calendar, până la vacanță. Altceva nu prea știu să fac cu el!' },
  { c: 'B', poza: 'arata', t: 'E un început foarte bun! Să ne amintim ce știm deja. O săptămână are șapte zile, iar o lună are treizeci sau treizeci și una de zile. Februarie are douăzeci și opt de zile, iar în anul bisect, douăzeci și nouă.', s: { obiecte: [], creta: ['1 săptămână = 7 zile', 'o lună: 30 sau 31 de zile', 'februarie: 28 sau 29 de zile'], cretaY: 110 } },
  { c: 'B', q: { text: 'Un an este bisect când numărul lui se împarte exact la 4. Care an este bisect?', rostit: 'Un an este bisect când numărul lui se împarte exact la patru. Care dintre acești ani este bisect?', var: [2028, 2027, 2030], corect: 2028, bine: 'Corect! Două mii douăzeci și opt împărțit la patru fac cinci sute șapte, fără rest. În acel an, februarie va avea douăzeci și nouă de zile.', rau: 'Căutăm anul care se împarte exact la patru. Două mii douăzeci și opt împărțit la patru fac cinci sute șapte, fără rest: el este anul bisect.' }, s: { creta: ['anul bisect: se împarte exact la 4'], cretaY: 160 } },

  // Pagina de calendar
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată o pagină de calendar: luna martie a anului două mii douăzeci și șapte. Sus sunt zilele săptămânii, de luni până duminică. Fiecare rând este o săptămână, iar fiecare coloană adună aceeași zi a săptămânii.', s: { obiecte: [martie(), et('z1', 'rând = o săptămână', 512, 110, '#fffbea', 20), et('z2', 'coloană = aceeași zi', 512, 190, '#fffbea', 20)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm în ce zi a săptămânii pică o dată, căutăm numărul ei și urcăm cu privirea pe coloană, până sus. Zece martie este în coloana de miercuri, deci pică miercuri.', s: { obiecte: [martie([10], 2), et('z1', '10 martie', 512, 110, '#fde68a', 24), et('z2', '↑ miercuri', 512, 190, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Ce zi a săptămânii este 19 martie?', rostit: 'Uită-te pe calendar. În ce zi a săptămânii pică nouăsprezece martie?', var: ['vineri', 'joi', 'sâmbătă'], corect: 'vineri', bine: 'Bravo! Nouăsprezece stă în a cincea coloană, sub litera V. Nouăsprezece martie pică vineri.', rau: 'Găsește numărul nouăsprezece, apoi urcă pe coloană până sus. Acolo scrie V, adică vineri.' }, s: { obiecte: [martie([19])] } },
  { c: 'B', poza: 'arata', t: 'Pe aceeași coloană, de la un rând la următorul, numărul crește cu șapte, pentru că trece o săptămână întreagă. Toate zilele de luni din martie sunt: întâi, opt, cincisprezece, douăzeci și doi și douăzeci și nouă.', s: { obiecte: [martie([], 0), et('z1', 'în jos: + 7', 512, 110, '#bfdbfe', 26)], creta: ['luni: 1, 8, 15, 22, 29'], cretaY: 285 } },
  { c: 'B', q: { text: 'Cercul de robotică are loc în fiecare miercuri. Prima întâlnire este pe 3 martie. În ce zi din martie este a treia întâlnire?', rostit: 'Cercul de robotică are loc în fiecare miercuri. Prima întâlnire este pe trei martie. În ce zi din martie este a treia întâlnire?', var: [17, 24, 10], corect: 17, bine: 'Corect! Prima pe trei, a doua pe zece, a treia pe șaptesprezece martie. Coborâm pe coloană câte un rând, adică adunăm câte șapte.', rau: 'Prima întâlnire e pe trei martie. Adunăm șapte: a doua e pe zece. Mai adunăm șapte: a treia e pe șaptesprezece martie.' }, s: { obiecte: [martie([3], 2)], creta: [] } },

  // Intervale de timp
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim intervale de timp. Câte zile trec de pe opt martie până pe douăzeci și doi martie? În aceeași lună, scădem: douăzeci și doi minus opt fac paisprezece zile. Pe calendar se vede: am coborât două rânduri, adică două săptămâni.', s: { obiecte: [martie([8, 22])], creta: ['22 − 8 = 14 zile = 2 săptămâni'], cretaY: 285 } },
  { c: 'B', poza: 'arata', t: 'Când intervalul trece dintr-o lună în alta, socotim în două bucăți. De pe douăzeci martie până pe cinci aprilie: întâi până la sfârșitul lui martie, apoi zilele din aprilie. Martie are treizeci și una de zile.', s: { obiecte: [et('d1', '20 martie', 120, 70, '#fde68a'), et('d2', '31 martie', 312, 70, '#fffbea'), et('d3', '5 aprilie', 504, 70, '#fde68a')], creta: ['până la 31 martie: 31 − 20 = 11 zile', 'în aprilie: încă 5 zile', 'în total: 11 + 5 = 16 zile'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc și eu? De pe douăzeci și cinci aprilie până pe trei mai. Aprilie are treizeci de zile: treizeci minus douăzeci și cinci fac cinci. Plus trei zile din mai, fac opt zile.', s: { obiecte: [et('d1', '25 aprilie', 120, 70, '#fde68a'), et('d2', '30 aprilie', 312, 70, '#fffbea'), et('d3', '3 mai', 504, 70, '#fde68a')], creta: ['până la 30 aprilie: 30 − 25 = 5 zile', 'în mai: încă 3 zile', 'în total: 5 + 3 = 8 zile'], cretaY: 130 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai ținut minte că aprilie are doar treizeci de zile. Cine socotește cu treizeci și una greșește cu o zi. De aceea, înainte de calcul, verifică pe calendar câte zile are luna.' },
  { c: 'B', q: { text: 'Azi este 18 februarie 2027. Vacanța începe pe 6 martie. Peste câte zile începe vacanța?', rostit: 'Azi este optsprezece februarie, două mii douăzeci și șapte. Vacanța începe pe șase martie. Peste câte zile începe vacanța?', var: [16, 17, 12], corect: 16, bine: 'Bravo! Anul două mii douăzeci și șapte nu este bisect, deci februarie are douăzeci și opt de zile. Douăzeci și opt minus optsprezece fac zece, plus șase zile din martie fac șaisprezece.', rau: 'În acest an, februarie are douăzeci și opt de zile. Până la sfârșitul lui februarie sunt zece zile, iar în martie încă șase: zece plus șase fac șaisprezece.' }, s: { obiecte: [et('d1', '18 februarie', 160, 90, '#fde68a'), et('d3', '6 martie', 464, 90, '#fde68a')], creta: ['2027 nu este an bisect', 'februarie 2027: 28 de zile'], cretaY: 170 } },

  // Axa timpului
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru perioade lungi folosim axa timpului. Este o linie cu săgeată, ca axa numerelor, pe care anii stau la distanțe egale. Aici, între două liniuțe vecine sunt o sută de ani, adică un secol.', s: { obiecte: [axa, et('sec', 'un spațiu = 100 de ani', 312, 150, '#fffbea', 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Iată patru momente din istoria noastră. În o mie șase sute, Mihai Viteazul a unit pentru prima dată Țara Românească, Transilvania și Moldova. În o mie opt sute cincizeci și nouă a avut loc Unirea Principatelor, iar în o mie nouă sute optsprezece, Marea Unire. În două mii șapte, România a intrat în Uniunea Europeană.', s: { obiecte: [axa, ...evenimente([], true)] } },
  { c: 'B', q: { text: 'Așezate în ordine, de la cel mai vechi, care eveniment este al doilea?', var: ['Unirea Principatelor', 'Marea Unire', 'unirea lui Mihai'], corect: 'Unirea Principatelor', bine: 'Corect! De la stânga la dreapta, ordinea este: unirea lui Mihai Viteazul, Unirea Principatelor, Marea Unire și intrarea în Uniunea Europeană.', rau: 'Citim axa de la stânga la dreapta: întâi unirea lui Mihai Viteazul, apoi Unirea Principatelor. Ea este a doua.' } },
  { c: 'B', poza: 'arata', t: 'Axa ne ajută și la socoteli. Câți ani au trecut de la Unirea Principatelor până la Marea Unire? Scădem anii: o mie nouă sute optsprezece minus o mie opt sute cincizeci și nouă fac cincizeci și nouă de ani.', s: { obiecte: [axa, ...evenimente(['cuza', 'unire'])], creta: ['1918 − 1859 = 59 de ani'], cretaY: 20 } },
  { c: 'B', q: { text: 'Câți ani au trecut de la unirea lui Mihai Viteazul (1600) până la Unirea Principatelor (1859)?', rostit: 'Câți ani au trecut de la unirea lui Mihai Viteazul, din o mie șase sute, până la Unirea Principatelor, din o mie opt sute cincizeci și nouă?', var: [259, 359, 249], corect: 259, bine: 'Bravo! O mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani: mai mult de două secole și jumătate.', rau: 'Scădem anul mai vechi din anul mai nou: o mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani.' }, s: { obiecte: [axa, ...evenimente(['mihai', 'cuza'])], creta: ['1859 − 1600 = ?'], cretaY: 20 } },
  { c: 'B', q: { text: 'Între ce liniuțe de pe axă stă anul 2007?', rostit: 'Între ce liniuțe de pe axă stă anul două mii șapte, când România a intrat în Uniunea Europeană?', var: ['2000 și 2100', '1900 și 2000', '1800 și 1900'], corect: '2000 și 2100', bine: 'Corect! Două mii șapte vine după două mii și înainte de două mii o sută, foarte aproape de două mii. De aceea steagul stă chiar lângă liniuța lui două mii.', rau: 'Două mii șapte este mai mare decât două mii, dar mai mic decât două mii o sută. Stă între aceste două liniuțe, aproape de două mii.' }, s: { obiecte: [axa, ...evenimente(['ue'])], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Axa timpului seamănă cu axa numerelor! Doar că pe ea stau anii, iar fiecare an are povestea lui.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu calendarul și cu axa timpului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Calendarul și axa timpului', randuri: ['Pe calendar, pe aceeași coloană: plus 7 zile.', 'În aceeași lună: scădem datele.', 'Dintr-o lună în alta: întâi până la sfârșitul lunii.', 'Pe axă: în stânga ce e vechi, în dreapta ce e nou.', 'Anii dintre două evenimente: scădem anii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pe calendar, 4 martie este joi. Ce zi a săptămânii este 18 martie?', 'Pe calendar, patru martie este joi. Ce zi a săptămânii este optsprezece martie?', 'joi', ['vineri', 'miercuri'], 'Optsprezece minus patru fac paisprezece zile, adică exact două săptămâni.'),
    e('Câte zile trec de pe 6 mai până pe 27 mai?', 'Câte zile trec de pe șase mai până pe douăzeci și șapte mai?', 21, [20, 22], 'În aceeași lună, scădem: douăzeci și șapte minus șase.'),
    e('Câte zile trec de pe 25 iulie până pe 4 august?', 'Câte zile trec de pe douăzeci și cinci iulie până pe patru august?', 10, [9, 11], 'Iulie are treizeci și una de zile. Socotește întâi până la sfârșitul lui iulie.'),
    e('Care an este bisect?', null, 2032, [2030, 2026], 'Anul bisect se împarte exact la patru.'),
    e('Pe axa timpului, care an stă cel mai la stânga?', null, 1859, [1918, 2007], 'În stânga stau anii cei mai vechi, adică cei mai mici.'),
    e('Câți ani au trecut de la Marea Unire (1918) până la intrarea României în Uniunea Europeană (2007)?', 'Câți ani au trecut de la Marea Unire, din o mie nouă sute optsprezece, până la intrarea României în Uniunea Europeană, din două mii șapte?', 89, [99, 79], 'Scade anul mai vechi din anul mai nou.'),
  ];
}
