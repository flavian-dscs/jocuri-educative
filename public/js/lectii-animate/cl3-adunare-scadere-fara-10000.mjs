// Matematică, clasa a III-a: Adunarea și scăderea până la 10 000, fără trecere peste ordin (mii și sute întregi; în coloană, cu patru coloane; numere cu cifre diferite; proba; o problemă). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-fara-10000', titlu: 'Adunăm și scădem până la 10 000, fără trecere', icon: '➕', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-fara-trecere-10000'] };
export const CAPITOLE = ['Pornim', 'Mii și sute întregi', 'În coloană', 'Încearcă tu', 'Regula'];

// calculul în coloană, cu mii (M), sute (S), zeci (Z) și unități (U); zerourile din fața numărului nu se scriu
// r = cifrele rezultatului ({ u, z, s, m }); lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['m', 's', 'z', 'u'];
const X = { m: 100, s: 160, z: 220, u: 280 };
const CUL = { m: '#86efac', s: '#f9a8d4', z: '#93c5fd', u: '#fde68a' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 50, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(4, ' '); return { m: c[0], s: c[1], z: c[2], u: c[3] }; };
const coloana = (a, b, semn, { r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 24, c: CUL[p], x: X[p], y: 30 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 100, { lumina: lum === p })),
    cif('semn', semn, 45, 160),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 290, h: 6, x: 180, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 475, y: 80 + i * 60 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere de patru cifre. Începem cu calculele în care nicio coloană nu trece de zece.' },
  { c: 'C', poza: 'gandeste', t: 'Numere cu patru cifre? Sună foarte greu!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Deloc! Uite: trei mii plus patru mii. Gândește-te la trei plus patru, doar că acum numărăm mii. Rezultatul este șapte mii.', s: { creta: ['3 + 4 = 7', '3 mii + 4 mii = 7 mii', '!3000 + 4000 = 7000'], cretaY: 110 } },
  { c: 'B', q: { text: '8000 − 5000 = ?', rostit: 'Opt mii minus cinci mii. Cât fac?', var: [3000, 300, 13000], corect: 3000, bine: 'Bravo! Opt minus cinci fac trei, deci opt mii minus cinci mii fac trei mii.', rau: 'Gândește-te la opt minus cinci, adică trei. Opt mii minus cinci mii fac trei mii.' }, s: { creta: ['8000 − 5000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel cu sutele întregi: două mii trei sute plus cinci sute. Se schimbă doar sutele: trei sute plus cinci sute fac opt sute. Rezultatul este două mii opt sute.', s: { creta: ['2300 + 500 = ?', '300 + 500 = 800', '!2300 + 500 = 2800'], cretaY: 110 } },
  { c: 'B', q: { text: '4600 − 400 = ?', rostit: 'Patru mii șase sute minus patru sute. Cât fac?', var: [4200, 200, 4000], corect: 4200, bine: 'Corect! Miile rămân aceleași, iar șase sute minus patru sute fac două sute: patru mii două sute.', rau: 'Scădem doar din sute: șase sute minus patru sute fac două sute. Miile rămân: patru mii două sute.' }, s: { creta: ['4600 − 400 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru numere oarecare scriem în coloană, acum cu patru coloane: mii, sute, zeci și unități. Trei mii două sute patruzeci și cinci plus patru mii cinci sute doisprezece.', s: { obiecte: coloana(3245, 4512, '+'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem tot cu unitățile: cinci plus doi egal șapte. Apoi zecile: patru plus unu egal cinci.', s: { obiecte: [...coloana(3245, 4512, '+', { r: { u: 7, z: 5 }, lum: 'z' }), ...pasi(['Unități: 5 + 2 = 7', 'Zeci: 4 + 1 = 5'])] } },
  { c: 'B', q: { text: '2 + 5 = ?', rostit: 'La sute: doi plus cinci. Cât fac?', var: [7, 6, 8], corect: 7, bine: 'Bravo! Scriem șapte la sute.', rau: 'Doi plus cinci fac șapte. Scriem șapte la sute.' }, s: { obiecte: [...coloana(3245, 4512, '+', { r: { u: 7, z: 5 }, lum: 's' }), ...pasi(['Unități: 5 + 2 = 7', 'Zeci: 4 + 1 = 5'])] } },
  { c: 'B', poza: 'bucuros', t: 'La mii: trei plus patru egal șapte. Rezultatul este șapte mii șapte sute cincizeci și șapte.', s: { obiecte: [...coloana(3245, 4512, '+', { r: { u: 7, z: 5, s: 7, m: 7 } }), ...pasi(['Unități: 5 + 2 = 7', 'Zeci: 4 + 1 = 5', 'Sute: 2 + 5 = 7', 'Mii: 3 + 4 = 7'])], creta: ['!3245 + 4512 = 7757'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Scăderea merge la fel, coloană cu coloană. Opt mii șapte sute șaizeci și nouă minus cinci mii trei sute patruzeci și șapte.', s: { obiecte: coloana(8769, 5347, '−'), creta: [] } },
  { c: 'B', q: { text: '8769 − 5347 = ?', rostit: 'Scădem pe rând unitățile, zecile, sutele și miile. Cât face opt mii șapte sute șaizeci și nouă minus cinci mii trei sute patruzeci și șapte?', var: [3422, 3412, 3522], corect: 3422, bine: 'Bravo! Nouă minus șapte, doi. Șase minus patru, doi. Șapte minus trei, patru. Opt minus cinci, trei. Trei mii patru sute douăzeci și doi.', rau: 'Pe rând: nouă minus șapte fac doi, șase minus patru fac doi, șapte minus trei fac patru, opt minus cinci fac trei. Trei mii patru sute douăzeci și doi.' }, s: { obiecte: coloana(8769, 5347, '−', { lum: 'u' }) } },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: trei mii patru sute douăzeci și doi plus cinci mii trei sute patruzeci și șapte egal opt mii șapte sute șaizeci și nouă. Am lucrat corect!', s: { obiecte: coloana(8769, 5347, '−', { r: { u: 2, z: 2, s: 4, m: 3 } }), creta: ['!3422 + 5347 = 8769 ✔'], cretaY: 300 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție când numerele nu au la fel de multe cifre! Șase mii patru sute treizeci și opt plus trei sute cincizeci și unu: scriem unitățile sub unități. La mii, al doilea număr nu are nimic.', s: { obiecte: coloana(6438, 351, '+'), creta: [] } },
  { c: 'B', q: { text: '6438 + 351 = ?', rostit: 'Șase mii patru sute treizeci și opt plus trei sute cincizeci și unu. Cât fac?', var: [6789, 9948, 6779], corect: 6789, bine: 'Perfect! Unități, nouă. Zeci, opt. Sute, șapte. Miile rămân șase. Șase mii șapte sute optzeci și nouă.', rau: 'Așezăm unitățile sub unități. Opt plus unu fac nouă, trei plus cinci fac opt, patru plus trei fac șapte, iar miile rămân șase.' }, s: { obiecte: coloana(6438, 351, '+', { lum: 'm' }) } },
  { c: 'B', poza: 'arata', t: 'O problemă: o fermă a strâns luni patru mii două sute cincizeci de ouă, iar marți trei mii șapte sute douăzeci și opt de ouă.', s: { obiecte: [{ k: 'ou', e: '🥚', m: 90, x: 312, y: 90 }, { k: 'l', w: 'luni: 4250', box: true, m: 28, x: 180, y: 220 }, { k: 'ma', w: 'marți: 3728', box: true, m: 28, x: 444, y: 220 }] } },
  { c: 'B', q: { text: 'Câte ouă s-au strâns în cele două zile?', rostit: 'Câte ouă s-au strâns în total, în cele două zile?', var: [7978, 7988, 8978], corect: 7978, bine: 'Bravo! Patru mii două sute cincizeci plus trei mii șapte sute douăzeci și opt egal șapte mii nouă sute șaptezeci și opt.', rau: 'Adunăm pe coloane: zero plus opt, opt. Cinci plus doi, șapte. Doi plus șapte, nouă. Patru plus trei, șapte. Șapte mii nouă sute șaptezeci și opt.' }, s: { creta: ['4250 + 3728 = ?'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Așez cifrele pe coloane și calculez de la unități spre mii.', s: { creta: ['!4250 + 3728 = 7978'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem numerele cu patru cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fără trecere peste ordin', randuri: ['3000 + 4000 = 7000, ca 3 + 4 = 7.', 'Scriem unitățile sub unități, zecile sub zeci, și tot așa.', 'Calculăm pe rând, de la unități spre mii.', 'Proba scăderii: 3422 + 5347 = 8769.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scrie cifrele pe coloane și calculează pe rând: unități, zeci, sute, mii.' });
  return [
    e('5000 + 3000 = ?', 'Cinci mii plus trei mii. Cât fac?', 8000, [800, 2000]),
    e('7400 − 300 = ?', 'Șapte mii patru sute minus trei sute. Cât fac?', 7100, [4400, 7000]),
    e('2134 + 5652 = ?', 'Două mii o sută treizeci și patru plus cinci mii șase sute cincizeci și doi. Cât fac?', 7786, [7776, 7886]),
    e('9876 − 4352 = ?', 'Nouă mii opt sute șaptezeci și șase minus patru mii trei sute cincizeci și doi. Cât fac?', 5524, [5534, 4524]),
    e('3507 + 1250 = ?', 'Trei mii cinci sute șapte plus o mie două sute cincizeci. Cât fac?', 4757, [4707, 4857]),
    e('📦 Erau 2468 de cutii. S-au vândut 1235. Câte au rămas?', 'Într-un depozit erau două mii patru sute șaizeci și opt de cutii. S-au vândut o mie două sute treizeci și cinci. Câte cutii au rămas?', 1233, [1333, 3703]),
  ];
}
