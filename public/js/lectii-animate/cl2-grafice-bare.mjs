// Matematică și explorarea mediului, clasa a II-a: Graficul cu bare; din tabel în grafic, citim barele pe scară (și între linii), comparăm și aflăm totalul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-grafice-bare', titlu: 'Graficul cu bare', icon: '📊', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-grafice-bare'] };
export const CAPITOLE = ['Pornim', 'Barele', 'Citim graficul', 'Comparăm', 'Regula'];

// animalele colegilor: câine 8, pisică 7, pește 3, papagal 4 (22 de răspunsuri)
const DATE = [['câine', 8], ['pisică', 7], ['pește', 3], ['papagal', 4]];
// graficul cu bare (SVG): o singură culoare, scara din 2 în 2 până la 10; „aprins” = bara evidențiată (cu valoarea scrisă deasupra)
const grafic = (aprins = -1) => {
  const y = (v) => 250 - v * 22;
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300"><rect width="520" height="300" rx="14" fill="#fff"/>';
  for (let v = 0; v <= 10; v += 2) s += `<line x1="58" x2="500" y1="${y(v)}" y2="${y(v)}" stroke="${v ? '#e2e8f0' : '#64748b'}" stroke-width="${v ? 1.5 : 2.5}"/><text x="46" y="${y(v) + 6}" font-size="17" font-family="Arial" font-weight="700" text-anchor="end" fill="#475569">${v}</text>`;
  s += '<text x="62" y="18" font-size="14" font-family="Arial" fill="#475569">copii</text>';
  DATE.forEach(([nume, v], i) => {
    const cx = 113 + i * 110, x0 = cx - 28, top = y(v);
    s += `<path d="M${x0} 250 V${top + 4} Q${x0} ${top} ${x0 + 4} ${top} H${x0 + 52} Q${x0 + 56} ${top} ${x0 + 56} ${top + 4} V250 Z" fill="${i === aprins ? '#f97316' : '#60a5fa'}"/>`;
    if (i === aprins) s += `<text x="${cx}" y="${top - 8}" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${v}</text>`;
    s += `<text x="${cx}" y="278" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${nume}</text>`;
  });
  return `data:image/svg+xml,${encodeURIComponent(s + '</svg>')}`;
};
const GR = (aprins) => [{ k: 'gr', img: grafic(aprins), x: 312, y: 170, m: 500, h: 288 }];
const TABEL = DATE.flatMap(([w, v], i) => [
  { k: `t${i}`, w, box: true, m: 24, x: 230, y: 70 + i * 70, bg: '#e0f2fe' },
  { k: `v${i}`, w: String(v), box: true, m: 26, x: 400, y: 70 + i * 70 },
]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să citim un grafic cu bare: un desen care arată numerele dintr-o privire.' },
  { c: 'C', poza: 'gandeste', t: 'Un desen care arată numere? Cum așa?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Am întrebat colegii ce animal au acasă. Răspunsurile le-am scris întâi într-un tabel.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm pentru fiecare animal o bară. Cu cât numărul e mai mare, cu atât bara e mai înaltă. Așa vedem imediat cine câștigă.', s: { obiecte: GR() } },
  { c: 'B', poza: 'arata', t: 'În stânga este o scară cu numere, ca o riglă așezată în picioare. Ca să citim o bară, ne uităm unde se oprește vârful ei pe scară. Bara pisicilor se oprește la șapte.', s: { obiecte: GR(1) } },
  { c: 'B', q: { text: 'Câți colegi au câine?', var: [8, 7, 6], corect: 8, bine: 'Bravo! Bara câinilor se oprește exact pe linia lui opt.', rau: 'Urmărim vârful barei câinilor până la scară: se oprește la opt.' }, s: { obiecte: GR() } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele bare se opresc între două linii. Bara peștilor trece de doi, dar nu ajunge la patru: se oprește la mijloc, adică la trei.', s: { obiecte: GR(2) } },
  { c: 'B', q: { text: 'Câți colegi au papagal?', var: [4, 3, 5], corect: 4, bine: 'Corect! Bara papagalilor se oprește pe linia lui patru.', rau: 'Vârful barei papagalilor este pe linia lui patru: patru colegi.' }, s: { obiecte: GR() } },
  { c: 'B', q: { text: 'Ce animal au cei mai puțini colegi?', var: ['peștele', 'papagalul', 'pisica'], corect: 'peștele', bine: 'Bravo! Bara peștilor este cea mai scurtă.', rau: 'Cel mai puțin înseamnă bara cea mai scurtă: bara peștilor.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Graficul ne ajută să comparăm. Câinii au opt, pisicile șapte. Opt minus șapte fac unu: un singur coleg în plus are câine.', s: { obiecte: GR(0), creta: ['8 - 7 = 1'], cretaY: 360 } },
  { c: 'B', q: { text: 'Cu câți colegi mai mulți au câine decât pește?', rostit: 'Opt colegi au câine, trei au pește. Cu câți colegi mai mulți au câine?', var: [5, 11, 4], corect: 5, bine: 'Corect! Opt minus trei fac cinci.', rau: 'Scădem: opt minus trei fac cinci colegi.' }, s: { obiecte: GR(), creta: ['8 - 3 = ?'] } },
  { c: 'B', q: { text: 'Câți colegi au răspuns în total?', rostit: 'Opt, șapte, trei și patru. Câți colegi au răspuns în total?', var: [22, 21, 20], corect: 22, bine: 'Bravo! Opt plus șapte fac cincisprezece, plus trei fac optsprezece, plus patru fac douăzeci și doi.', rau: 'Adunăm toate barele: opt plus șapte fac cincisprezece, plus trei fac optsprezece, plus patru fac douăzeci și doi.' }, s: { creta: ['8 + 7 + 3 + 4 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Fără să număr, văd imediat care bară e cea mai înaltă!', s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim un grafic cu bare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Graficul cu bare', randuri: ['Fiecare bară arată un număr.', 'Citim pe scară unde se oprește bara.', 'Bara cea mai înaltă arată cel mai mult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bara mai înaltă arată un număr mai mare. Citim numărul pe scară, acolo unde se oprește bara.' });
  const fructe = 'Bara merelor ajunge la șase, a perelor la nouă, a prunelor la patru.';
  return [
    e('Bara merelor ajunge la 6, a perelor la 9, a prunelor la 4. Ce fructe s-au cumpărat cel mai mult?', `${fructe} Ce fructe s-au cumpărat cel mai mult?`, 'perele', ['merele', 'prunele']),
    e('Bara merelor ajunge la 6, a perelor la 9. Cu cât e mai mare numărul perelor?', 'Bara merelor ajunge la șase, a perelor la nouă. Cu cât e mai mare numărul perelor?', 3, [15, 2]),
    e('Bara merelor ajunge la 6, a perelor la 9, a prunelor la 4. Câte fructe sunt în total?', `${fructe} Câte fructe sunt în total?`, 19, [18, 15]),
    e('Ce arată o bară mai înaltă?', null, 'un număr mai mare', ['un număr mai mic', 'același număr']),
    e('Scara are linii la 0, 2, 4, 6. O bară se oprește la mijloc între 4 și 6. Ce număr arată?', 'Scara are linii la zero, doi, patru și șase. O bară se oprește la mijloc, între patru și șase. Ce număr arată?', 5, [4, 6]),
    e('Ce citim pe scara din stânga graficului?', null, 'numerele', ['culorile', 'numele']),
  ];
}
