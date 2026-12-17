// Matematică și explorarea mediului, clasa a II-a: Ordonăm numerele până la 1000 (vecini, crescător, descrescător) și le găsim locul pe axa numerelor. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordonare-1000', titlu: 'Ordonăm numerele până la 1000', icon: '📏', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ordonare-0-1000'] };
export const CAPITOLE = ['Pornim', 'Vecinii', 'Axa numerelor', 'Ordonăm', 'Regula'];

// trei numere pe cartonașe, unul lângă altul; cel din mijloc (galben) are vecinii de o parte și de alta
const vecini = (a, b, c, asc = []) => [a, b, c].map((n, i) => ({ k: `v${i}`, w: asc.includes(i) ? '?' : String(n), l: ['înainte', 'numărul', 'după'][i], box: true, bg: i === 1 ? '#fde68a' : '#fffbea', m: 44, x: 150 + i * 162, y: 120 }));
// axa numerelor: o linie cu 11 gradații, din `pas` în `pas`, pornind de la `de`;
// `ales` = gradația arătată de săgeată, `asc` = gradația cu „?” în loc de număr, `lum` = gradațiile luminate
const AX = (i) => 42 + i * 54;
const axa = (de, pas, { ales = null, asc = null, lum = [], y = 170 } = {}) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => {
    const v = de + i * pas;
    return { k: `t${i}`, w: '|', l: v === asc ? '?' : String(v), m: 30, c: v === ales || v === asc ? '#fde68a' : '#fff', x: AX(i), y: y + 16, lumina: lum.includes(v) };
  }),
  ...(ales != null || asc != null ? [{ k: 'sageata', e: '⬇️', m: 40, x: AX(((ales ?? asc) - de) / pas), y: y - 52 }] : []),
];
// numerele de ordonat, pe cartonașe galbene; cheia rămâne aceeași, ca să se mute animat
const carti = (nr, y = 110) => nr.map((n, i) => ({ k: `c${n}`, w: String(n), box: true, bg: '#fde68a', m: 40, x: Math.round((624 * (i + 1)) / (nr.length + 1)), y }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi punem numerele mari în ordine și le căutăm locul pe axa numerelor.' },
  { c: 'C', poza: 'gandeste', t: 'Trei echipe au strâns capace: două sute cinci, cinci sute douăzeci și trei sute cincizeci. Cum le pun în ordine?', s: { obiecte: carti([205, 520, 350]) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, vecinii unui număr. Vecinul dinainte este cu unu mai mic, iar vecinul de după este cu unu mai mare.', s: { obiecte: vecini(449, 450, 451), creta: ['450 − 1 = 449', '450 + 1 = 451'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Atenție la numerele care se termină cu nouăzeci și nouă! După trei sute nouăzeci și nouă vine patru sute: zece unități fac o zece, iar zece zeci fac o sută.', s: { obiecte: vecini(398, 399, 400), creta: ['!399 + 1 = 400'] } },
  { c: 'B', q: { text: 'Ce număr vine imediat după 609?', rostit: 'Ce număr vine imediat după șase sute nouă?', var: [610, 700, 619], corect: 610, bine: 'Bravo! Șase sute nouă plus unu fac șase sute zece.', rau: 'Adăugăm o unitate: nouă unități și încă una fac o zece. Vine șase sute zece.' }, s: { obiecte: vecini(608, 609, 610, [2]), creta: [] } },
  { c: 'B', q: { text: 'Ce număr vine imediat înainte de 800?', rostit: 'Ce număr vine imediat înainte de opt sute?', var: [799, 790, 801], corect: 799, bine: 'Corect! Opt sute minus unu fac șapte sute nouăzeci și nouă.', rau: 'Vecinul dinainte este cu unu mai mic: șapte sute nouăzeci și nouă.' }, s: { obiecte: vecini(799, 800, 801, [0]) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe axa numerelor, numerele stau în ordine: cele mici în stânga, cele mari în dreapta. Uite axa de la trei sute la patru sute, din zece în zece.', s: { obiecte: axa(300, 10) } },
  { c: 'B', poza: 'arata', t: 'Unde stă trei sute șaizeci? Pornim de la trei sute și facem șase pași de câte zece.', s: { obiecte: axa(300, 10, { ales: 360, lum: [310, 320, 330, 340, 350, 360] }) } },
  { c: 'B', q: { text: 'Ce număr arată săgeata?', rostit: null, var: [380, 370, 390], corect: 380, bine: 'Corect! După trei sute șaptezeci vine trei sute optzeci.', rau: 'Numărăm din zece în zece: trei sute șaptezeci, trei sute optzeci. Săgeata arată trei sute optzeci.' }, s: { obiecte: axa(300, 10, { asc: 380 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ordonăm capacele echipelor. Comparăm sutele: două, cinci și trei.', s: { obiecte: carti([205, 520, 350]), creta: ['2 sute, 5 sute, 3 sute'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Crescător înseamnă de la cel mai mic la cel mai mare: două sute cinci, trei sute cincizeci, cinci sute douăzeci.', s: { obiecte: carti([205, 350, 520]), creta: ['!205 < 350 < 520'] } },
  { c: 'B', poza: 'arata', t: 'Descrescător înseamnă invers, de la cel mai mare la cel mai mic: cinci sute douăzeci, trei sute cincizeci, două sute cinci.', s: { obiecte: carti([520, 350, 205]), creta: ['!520 > 350 > 205'] } },
  { c: 'B', q: { text: 'Ordonăm crescător: 618, 186, 681. Care este primul?', rostit: 'Ordonăm crescător numerele șase sute optsprezece, o sută optzeci și șase și șase sute optzeci și unu. Care este primul?', var: [186, 618, 681], corect: 186, bine: 'Bravo! O sută optzeci și șase are cele mai puține sute, deci este primul.', rau: 'Crescător începem cu cel mai mic. O sută optzeci și șase are doar o sută.' }, s: { obiecte: carti([618, 186, 681]), creta: [] } },
  { c: 'B', q: { text: 'Ordonează descrescător: 904, 490, 940', rostit: 'Ordonează descrescător numerele nouă sute patru, patru sute nouăzeci și nouă sute patruzeci. Care este ordinea corectă?', var: ['940, 904, 490', '490, 904, 940', '904, 940, 490'], corect: '940, 904, 490', bine: 'Perfect! Nouă sute patruzeci, nouă sute patru, patru sute nouăzeci: de la mare la mic.', rau: 'Descrescător începem cu cel mai mare. Nouă sute patruzeci are cele mai multe zeci dintre cele cu nouă sute, apoi nouă sute patru, apoi patru sute nouăzeci.' }, s: { obiecte: carti([904, 490, 940]) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Crescător urc de la mic la mare, descrescător cobor de la mare la mic.', s: { obiecte: carti([940, 904, 490]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ordonăm numerele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordonăm numerele', randuri: ['Crescător: de la cel mai mic la cel mai mare.', 'Descrescător: de la cel mai mare la cel mai mic.', 'Pe axă, numerele cresc de la stânga la dreapta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Compară sutele, apoi zecile, apoi unitățile. Vecinii sunt cu unu mai mic și cu unu mai mare.' });
  return [
    e('Ce număr vine imediat după 299?', 'Ce număr vine imediat după două sute nouăzeci și nouă?', 300, [290, 298]),
    e('Ce număr vine imediat înainte de 510?', 'Ce număr vine imediat înainte de cinci sute zece?', 509, [500, 511]),
    e('Care este cel mai mic: 732, 327 sau 723?', 'Care este cel mai mic număr: șapte sute treizeci și doi, trei sute douăzeci și șapte sau șapte sute douăzeci și trei?', 327, [723, 732]),
    e('Care este cel mai mare: 815, 851 sau 581?', 'Care este cel mai mare număr: opt sute cincisprezece, opt sute cincizeci și unu sau cinci sute optzeci și unu?', 851, [815, 581]),
    e('Pe axă: 400, 410, 420, ?', 'Pe axă: patru sute, patru sute zece, patru sute douăzeci. Ce număr urmează?', 430, [421, 500]),
    e('Ordonează crescător: 160, 610, 106', 'Ordonează crescător numerele o sută șaizeci, șase sute zece și o sută șase.', '106, 160, 610', ['160, 106, 610', '610, 160, 106']),
  ];
}
