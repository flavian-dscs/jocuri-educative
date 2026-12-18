// Matematică, clasa a III-a: Numerele de la 1000 la 10 000, pe larg: cifră și număr, ordinele (zece unități → o zece → o sută → o mie),
// formarea din mii, sute, zeci și unități, citirea și scrierea (zero pe locurile goale), numărarea din 1000, 100 și 10 cu trecere,
// predecesorul și succesorul, cel mai mic și cel mai mare număr de patru cifre, numere formate cu cifre date, capcanele la scriere. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numere-10000-complet', baza: 'cl3-numere-10000', titlu: 'Numerele până la 10 000: formăm, citim, scriem', icon: '🔢', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-numere-0-10000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 44, x, y, ...alt });
// treptele: 1, 10, 100, 1000 (fiecare de zece ori mai mare)
const TREPTE = [['1', 'o unitate'], ['10', 'o zece'], ['100', 'o sută'], ['1000', 'o mie']].map(([w, l], i) => ({ k: `t${i}`, w, l, box: true, bg: ['#fde68a', '#dbeafe', '#bfdbfe', '#93c5fd'][i], m: 30 + i * 4, x: 96 + i * 144, y: 110 }));
// miile întregi, de la 1000 la 10 000, pe două rânduri
const mii = (lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `m${i}`, w: i === 9 ? '10 000' : String((i + 1) * 1000), box: true, bg: i === 9 ? '#fde68a' : '#fffbea', m: 26, x: 80 + (i % 5) * 116, y: i < 5 ? 90 : 190, lumina: lum.includes(i + 1) }));
// tabelul M S Z U, cu câte o cifră pe cartonaș; `lum` = locurile luminate ('m', 's', 'z', 'u')
const COL = [['m', 'M', 192], ['s', 'S', 272], ['z', 'Z', 352], ['u', 'U', 432]];
const tabel = (n, lum = [], y = 130) => {
  const c = String(n).padStart(4, '0');
  return [
    ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 32, c: '#fde68a', x, y: y - 70 })),
    ...COL.map(([p, , x], i) => ({ k: `c${p}`, w: c[i], box: true, m: 52, x, y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};
// un număr desenat: cartonașe 1000, 100, 10 și bile pentru unități
const sir = (p, cate, pas, o, y) => Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 + (i - (cate - 1) / 2) * pas), y }));
const desen = (n) => [
  ...sir('dm', Math.floor(n / 1000), 120, { w: '1000', box: true, bg: '#93c5fd', m: 28 }, 45),
  ...sir('ds', Math.floor(n / 100) % 10, 96, { w: '100', box: true, bg: '#bfdbfe', m: 26 }, 110),
  ...sir('dz', Math.floor(n / 10) % 10, 70, { w: '10', box: true, bg: '#dbeafe', m: 24 }, 170),
  ...sir('du', n % 10, 48, { e: '🟡', m: 30 }, 225),
];
// un număr cu vecinii lui: predecesorul (stânga) și succesorul (dreapta)
const vecini = (n, arata = true) => [
  nr('vp', arata ? n - 1 : '?', 130, 130, { l: 'predecesorul', bg: '#dbeafe' }),
  nr('vn', n, 312, 130, { bg: '#fde68a', m: 52 }),
  nr('vs', arata ? n + 1 : '?', 494, 130, { l: 'succesorul', bg: '#dcfce7' }),
];
// cartonașele cu cifre ale Anei
const cifreAna = (lista, y = 80) => lista.map((d, i) => ({ k: `ca${i}`, w: String(d), box: true, bg: '#fde68a', m: 44, x: 170 + i * 95, y }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi intrăm în lumea numerelor până la zece mii. Le formăm, le citim, le scriem și le găsim vecinii.' },
  { c: 'C', poza: 'gandeste', t: 'Până acum am lucrat cu numere până la o mie. Ce vine după o mie?' },
  { c: 'B', poza: 'arata', t: 'Întâi, două cuvinte pe care nu le confundăm. Cifrele sunt doar zece semne, de la zero la nouă. Cu ele scriem orice număr, oricât de mare.', s: { obiecte: [], creta: ['cifrele: 0 1 2 3 4 5 6 7 8 9', 'numere: 7, 45, 308, 2026'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Acum treptele numerelor. Zece unități fac o zece, zece zeci fac o sută, iar zece sute fac o mie. Fiecare treaptă este de zece ori mai mare decât cea dinainte.', s: { obiecte: TREPTE, creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câte zeci are o mie, în total?', rostit: null, var: [100, 10, 1000], corect: 100, bine: 'Bravo! O mie are zece sute, iar fiecare sută are zece zeci. În total, o sută de zeci.', rau: 'O sută are zece zeci, iar o mie are zece sute. Zece sute a câte zece zeci fac o sută de zeci.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum numărăm din mie în mie: o mie, două mii, trei mii, până la nouă mii. Încă o mie, și ajungem la zece mii!', s: { obiecte: mii([10]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nouă mii nouă sute nouăzeci și nouă este cel mai mare număr cu patru cifre. Încă unu, și ajungem la zece mii, cel mai mic număr cu cinci cifre: unu urmat de patru zerouri.', s: { obiecte: [], creta: ['1000 = cel mai mic număr cu 4 cifre', '9999 = cel mai mare număr cu 4 cifre', '9999 + 1 = 10 000, cu 5 cifre'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Așa formăm un număr. Trei cartonașe de o mie, două de o sută, cinci de zece și patru unități. Împreună fac trei mii două sute cincizeci și patru.', s: { obiecte: desen(3254), creta: ['3 mii + 2 sute + 5 zeci + 4 unități = 3254'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Un număr de patru cifre are patru locuri: mii, sute, zeci și unități. Prima cifră din stânga arată miile. Ultima, din dreapta, arată unitățile.', s: { obiecte: tabel(3254, ['m']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Citim în două bucăți. Întâi miile, apoi restul, exact ca la numerele de trei cifre. Șase mii, apoi patru sute șaptezeci și doi.', s: { obiecte: [nr('n', '6472', 312, 80, { m: 60 }), nr('a', '6', 170, 230, { bg: '#fde68a', l: 'șase mii' }), nr('b', '472', 420, 230, { l: 'patru sute șaptezeci și doi' })] } },
  { c: 'B', q: { text: 'Cum se citește 4060?', rostit: 'Cum se citește numărul de pe tablă?', var: ['patru mii șaizeci', 'patru mii șase sute', 'patru sute șaizeci'], corect: 'patru mii șaizeci', bine: 'Corect! Patru mii, nicio sută, șase zeci și nicio unitate: patru mii șaizeci.', rau: 'Prima cifră arată miile: patru mii. La sute e zero, deci nu spunem nimic. Urmează șase zeci: patru mii șaizeci.' }, s: { obiecte: [nr('n', '4060', 312, 130, { m: 64 })] } },
  { c: 'B', poza: 'arata', t: 'Putem număra și din sută în sută sau din zece în zece. Fii {atent} la trecere! După două mii nouă sute urmează trei mii, iar după patru mii nouă sute nouăzeci urmează cinci mii.', s: { obiecte: [], creta: ['din 100 în 100: 2700, 2800, 2900, 3000, 3100', 'din 10 în 10: 4970, 4980, 4990, 5000, 5010'], cretaY: 130 } },
  { c: 'B', q: { text: '6800, 6900, ?', rostit: 'Numărăm din sută în sută: șase mii opt sute, șase mii nouă sute. Ce număr urmează?', var: [7000, 6910, 6100], corect: 7000, bine: 'Bravo! Nouă sute plus încă o sută fac zece sute, adică o mie. După șase mii nouă sute vine șapte mii.', rau: 'Adunăm o sută. Nouă sute și încă o sută fac zece sute, adică încă o mie. Așa ajungem la șapte mii.' }, s: { creta: ['6800, 6900, ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice număr are doi vecini. Predecesorul este numărul dinaintea lui, cu unu mai mic. Succesorul este numărul de după el, cu unu mai mare.', s: { obiecte: vecini(4572), creta: ['4571 = 4572 − 1', '4573 = 4572 + 1'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Predecesorul lui cinci mii este patru mii!', s: { obiecte: vecini(5000, false), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Patru mii este cu o mie mai mic, nu cu unu. Predecesorul lui cinci mii este patru mii nouă sute nouăzeci și nouă. Succesorul lui este cinci mii unu.', s: { obiecte: vecini(5000), creta: ['5000 − 1 = 4999', '5000 + 1 = 5001'], cretaY: 260 } },
  { c: 'B', q: { text: 'Succesorul lui 7099 = ?', rostit: 'Care este succesorul lui șapte mii nouăzeci și nouă?', var: [7100, 7010, 8000], corect: 7100, bine: 'Corect! Nouă unități și încă una fac o zece. Nouă zeci și încă una fac o sută. Ajungem la șapte mii o sută.', rau: 'Succesorul este cu unu mai mare. Șapte mii nouăzeci și nouă plus unu fac șapte mii o sută.' }, s: { obiecte: [nr('vn', '7099', 312, 130, { bg: '#fde68a', m: 52 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum scriem cu cifre. Tu spui, eu scriu: opt mii trei sute nouă. Ce cifre punem în tabel?', s: { obiecte: tabel(8309).map((o) => (o.k[0] === 'c' ? { ...o, w: '?' } : o)) } },
  { c: 'C', poza: 'gandeste', t: 'Opt la mii și trei la sute. Zeci nu are, deci pun zero. La unități pun nouă: opt mii trei sute nouă.', s: { obiecte: tabel(8309, ['z']) } },
  { c: 'B', q: { text: 'Scrie cu cifre: două mii optzeci', rostit: 'Cum se scrie cu cifre numărul două mii optzeci?', var: [2080, 280, 2800, 20080], corect: 2080, bine: 'Bravo! Două mii, zero sute, opt zeci și zero unități: doi, zero, opt, zero.', rau: 'Două mii optzeci nu are sute, deci punem zero la sute. Are opt zeci și nicio unitate: doi, zero, opt, zero.' }, s: { obiecte: tabel(2080, ['s', 'u']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scriem exact cum auzim. Cinci mii șapte nu înseamnă cinci mii lipit de șapte. Așa ar ieși un număr cu cinci cifre! Numărul are patru locuri, iar golurile le umplem cu zero.', s: { obiecte: [], creta: ['greșit: 50007, are 5 cifre', 'corect: 5007'], cretaY: 140 } },
  { c: 'B', q: { text: 'Cum se scrie nouă mii nouă?', rostit: null, var: [9009, 90009, 909, 9090], corect: 9009, bine: 'Perfect! Nouă la mii, zero la sute, zero la zeci și nouă la unități.', rau: 'Numărul are doar patru locuri. Nouă mii nouă nu are sute și nici zeci: nouă, zero, zero, nouă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zero la citire. Zero ține locul, dar nu se citește. Șase mii patru, nu șase mii zero sute zero zeci patru.', s: { obiecte: [nr('n1', '6004', 200, 130, { l: 'șase mii patru' }), nr('n2', '6040', 424, 130, { l: 'șase mii patruzeci' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cel mai mare număr de patru cifre nu este nouă mii. Este nouă mii nouă sute nouăzeci și nouă. Iar cel mai mic nu este o mie unu, ci chiar o mie.', s: { obiecte: [], creta: ['cel mai mic număr cu 4 cifre: 1000', 'cel mai mare număr cu 4 cifre: 9999'], cretaY: 140 } },
  { c: 'B', q: { text: 'Cel mai mic număr de 4 cifre, toate diferite = ?', rostit: 'Care este cel mai mic număr de patru cifre, cu toate cifrele diferite?', var: [1023, 1234, 1000, 1012], corect: 1023, bine: 'Bravo! Prima cifră nu poate fi zero, deci punem unu. Apoi cele mai mici cifre rămase: zero, doi, trei.', rau: 'O mie repetă zero, iar o mie doisprezece repetă unu. Pe primul loc punem unu, apoi zero, doi și trei: o mie douăzeci și trei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Numerele mari apar peste tot. Vârful Moldoveanu, cel mai înalt din România, are două mii cinci sute patruzeci și patru de metri. Iar Dunărea curge prin România pe o mie șaptezeci și cinci de kilometri.', s: { obiecte: [{ k: 'munte', e: '⛰️', m: 110, x: 180, y: 120 }, nr('h', '2544 m', 180, 250, { l: 'Vârful Moldoveanu' }), { k: 'rau', e: '🌊', m: 110, x: 450, y: 120 }, nr('km', '1075 km', 450, 250, { l: 'Dunărea, în România' })], creta: [] } },
  { c: 'B', q: { text: '📚 Cărțile din bibliotecă au numere. Ultima are numărul 4999. Ce număr primește cartea nouă?', rostit: 'Cărțile din biblioteca școlii au numere, una după alta. Ultima carte are numărul patru mii nouă sute nouăzeci și nouă. Ce număr primește cartea nouă?', var: [5000, 4100, 5999], corect: 5000, bine: 'Corect! Cartea nouă primește succesorul: cinci mii.', rau: 'Cartea nouă primește numărul următor, adică succesorul. Patru mii nouă sute nouăzeci și nouă plus unu fac cinci mii.' }, s: { obiecte: [{ k: 'carti', e: '📚', m: 100, x: 312, y: 110 }, nr('c', '4999', 312, 250)] } },
  { c: 'B', poza: 'arata', t: 'Ana are patru cartonașe cu cifrele șapte, zero, trei și cinci. Cel mai mare număr pe care îl formează are cifrele în ordine descrescătoare: șapte mii cinci sute treizeci.', s: { obiecte: [...cifreAna([7, 0, 3, 5]), nr('max', '7530', 200, 220, { l: 'cel mai mare' })] } },
  { c: 'B', poza: 'arata', t: 'Pentru cel mai mic, punem cifrele în ordine crescătoare. Dar zero nu poate sta primul! Deci începem cu trei, apoi zero, cinci și șapte: trei mii cincizeci și șapte.', s: { obiecte: [...cifreAna([7, 0, 3, 5]), nr('max', '7530', 200, 220, { l: 'cel mai mare' }), nr('min', '3057', 424, 220, { l: 'cel mai mic', bg: '#dcfce7' })] } },
  { c: 'B', q: { text: 'Cu cifrele 4, 0, 9, 2, care e cel mai mic număr de 4 cifre?', rostit: 'Cu cifrele patru, zero, nouă și doi, folosite câte o dată, care este cel mai mic număr de patru cifre?', var: [2049, 2094, 4029], corect: 2049, bine: 'Bravo! Pe primul loc punem doi, cea mai mică cifră diferită de zero. Apoi zero, patru și nouă.', rau: 'Zero nu poate sta primul, deci începem cu doi. Apoi punem cifrele rămase de la mică la mare: zero, patru, nouă.' }, s: { obiecte: cifreAna([4, 0, 9, 2], 130) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Citesc întâi miile, pun zero pe locurile goale și știu să găsesc vecinii unui număr.', s: { obiecte: [], creta: ['!4999 → 5000 → 5001'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum formăm, citim și scriem numerele până la zece mii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele până la 10000', randuri: ['Zece sute fac 1000; după 9999 urmează 10000.', 'Citim întâi miile, apoi restul: 6472.', 'Unde lipsește un ordin, scriem zero: 5007.', 'Predecesorul e cu 1 mai mic, succesorul cu 1 mai mare.', 'Cel mai mic număr cu 4 cifre este 1000, cel mai mare 9999.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prima cifră din stânga arată miile. Citim întâi miile, apoi restul. Unde lipsește ceva, scriem zero.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Scrie cu cifre: patru mii cinci sute doi', 'Cum se scrie cu cifre numărul patru mii cinci sute doi?', 4502, [452, 4520]),
    b('Cum se citește 9070?', 'Cum se citește numărul scris pe ecran?', 'nouă mii șaptezeci', ['nouă mii șapte sute', 'nouă sute șaptezeci']),
    b('Ce număr urmează după 2999?', 'Ce număr urmează după două mii nouă sute nouăzeci și nouă?', 3000, [2998, 3999], 'Adună unu. Zece sute fac o mie.'),
    // mediu
    e('Predecesorul lui 6000 = ?', 'Care este predecesorul lui șase mii?', 5999, [5000, 6001], 'Predecesorul este cu unu mai mic.'),
    e('3970, 3980, 3990, ?', 'Numărăm din zece în zece: trei mii nouă sute șaptezeci, trei mii nouă sute optzeci, trei mii nouă sute nouăzeci. Ce urmează?', 4000, [3910, 3991], 'Adună zece. Zece zeci fac o sută, iar zece sute fac o mie.'),
    e('5 mii, 4 zeci și 6 unități = ?', 'Cinci mii, patru zeci și șase unități. Ce număr este?', 5046, [546, 5460], 'Numărul nu are sute, deci pune zero pe locul sutelor.'),
    // de gândire
    e('Cel mai mare număr de 4 cifre, toate diferite = ?', 'Care este cel mai mare număr de patru cifre, cu toate cifrele diferite?', 9876, [9999, 9870], 'Pune pe rând cele mai mari cifre, fără să repeți vreuna.'),
    e('Cu cifrele 6, 0, 1, 8, care e cel mai mic număr de 4 cifre?', 'Cu cifrele șase, zero, unu și opt, folosite câte o dată, care este cel mai mic număr de patru cifre?', 1068, [168, 1086], 'Zero nu poate sta pe primul loc. Începe cu cea mai mică cifră diferită de zero.'),
  ];
}
