// Educație fizică, clasa a IV-a: sporturile cu racheta — cum se numără punctele și ce greșeli pierd punctul la
// badminton (fiecare schimb aduce un punct, setul la douăzeci și unu, fluturașul pe linie e bun), tenis de masă
// (fără lovituri din zbor, mâna liberă nu atinge masa, serviciul repetat, setul la unsprezece) și tenis (egalitate,
// avantaj, ghem, setul de șase ghemuri); loviturile la badminton; regulile de bază ale sporturilor de sezon: schi
// (prioritatea celui din față, plugul), sanie, patinaj, înot (regulile bazinului, procedeele), șah (piesa atinsă se
// mută, șah-mat), rugby (eseul, pasa înapoi). Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sporturi-racheta-sezon', titlu: 'Badminton, tenis, tenis de masă și sporturile de sezon', icon: '🏸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sporturi-racheta-sezon'] };
export const CAPITOLE = ['Pornim', 'Badminton', 'Tenis de masă și tenis', 'Sporturile de sezon', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const RACHETE = rand([['bad', '🏸', 'badminton'], ['tm', '🏓', 'tenis de masă'], ['ten', '🎾', 'tenis']], 150, { m: 90 });
const BAD = coloanaCuv([['b1', 'fiecare schimb: un punct'], ['b2', 'setul: 21 de puncte, cu 2 diferență'], ['b3', 'meciul: 2 seturi câștigate'], ['b4', 'fluturașul pe linie e bun']], 80, { m: 20, bg: '#e0f2fe' }, 66);
const GRES_B = coloanaCuv([['g1', '✖ fluturașul cade afară'], ['g2', '✖ nu trece fileul'], ['g3', '✖ ating fileul cu racheta'], ['g4', '✖ lovesc de două ori']], 80, { m: 20, bg: '#fee2e2' }, 66);
const LOV = [
  { k: 'l1', e: '⬆️', m: 70, l: 'înaltă, în fundul terenului', x: 110, y: 130, cls: 'ingust' },
  { k: 'l2', e: '🪶', m: 70, l: 'scurtă, lângă fileu', x: 312, y: 130, cls: 'ingust' },
  { k: 'l3', e: '⚡', m: 70, l: 'de atac, de sus în jos', x: 514, y: 130, cls: 'ingust' },
];
const TM = coloanaCuv([['m1', 'mingea sare o dată pe partea mea'], ['m2', 'mâna liberă nu atinge masa'], ['m3', 'serviciul atinge fileul și intră: se repetă'], ['m4', 'setul: 11 puncte, cu 2 diferență']], 80, { m: 19, bg: '#fde68a' }, 66);
const TEN = [
  et('n1', '0 · 15 · 30 · 40 · ghem', 312, 70, '#bbf7d0', 24),
  et('n2', '40 – 40 = egalitate', 312, 150, '#dcfce7', 21),
  et('n3', 'câștig punctul → avantaj', 312, 210, '#dcfce7', 21),
  et('n4', 'încă un punct → ghem', 312, 270, '#dcfce7', 21),
  et('n5', 'setul: 6 ghemuri, cu 2 diferență', 312, 330, '#fef9c3', 20),
];
const IARNA = coloanaCuv([['i1', 'schi: cel din față are prioritate'], ['i2', 'schi: mă opresc pe marginea pârtiei'], ['i3', 'plugul: vârfurile aproape, cozile depărtate'], ['i4', 'sania: așezat, cu picioarele înainte'], ['i5', 'patinaj: toți în aceeași direcție']], 60, { m: 19, bg: '#e0f2fe' }, 62);
const ALTE = [
  { k: 'ino', e: '🏊', m: 70, l: 'înot', x: 110, y: 80 },
  et('ino2', 'duș, cască de baie, nu alerg pe margine', 360, 80, '#bfdbfe', 18),
  { k: 'sah', e: '♟️', m: 70, l: 'șah', x: 110, y: 190 },
  et('sah2', 'piesa atinsă se mută; câștigă șah-matul', 360, 190, '#fef9c3', 18),
  { k: 'rug', e: '🏉', m: 70, l: 'rugby', x: 110, y: 300 },
  et('rug2', 'pasa doar înapoi; eseul în terenul de țintă', 360, 300, '#fde68a', 18),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi priza, poziția de așteptare, lovitura de dreapta și de stânga și ce echipament ne apără iarna și la apă. Azi aflăm cum se numără punctele, ce greșeli pierd punctul și regulile de bază ale sporturilor de sezon.', s: { obiecte: RACHETE } },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim încheieturile, umerii și gleznele. Lăsăm loc liber în jur, iar cei care așteaptă stau în spatele liniei, departe de cine lovește.' },

  { cap: 1, c: 'B', poza: 'arata', t: 'La badminton, fiecare schimb aduce un punct, indiferent cine a servit. Setul se câștigă la douăzeci și unu de puncte, cu cel puțin două puncte diferență, iar meciul îl câștigă cine ia două seturi.', s: { obiecte: lum(BAD, ['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'Pierzi punctul dacă fluturașul cade în afara terenului, dacă nu trece fileul, dacă atingi fileul cu racheta sau cu corpul ori dacă lovești fluturașul de două ori. Fluturașul căzut pe linie este bun.', s: { obiecte: GRES_B } },
  { c: 'B', q: { text: 'Fluturașul cade exact pe linia terenului adversarului. Cum este?', var: ['bun, în teren', 'afară', 'se repetă'], corect: 'bun, în teren', bine: 'Corect! Linia face parte din teren.', rau: 'La badminton, linia face parte din teren, deci fluturașul căzut pe linie este bun.' }, s: { obiecte: lum(BAD, 'b4') } },
  { c: 'B', poza: 'arata', t: 'Loviturile: lovitura înaltă trimite fluturașul în fundul terenului. Lovitura scurtă îl lasă să cadă lângă fileu. Lovitura de atac vine de sus în jos, repede, spre podea.', s: { obiecte: LOV } },
  { c: 'B', q: { text: 'Adversarul a venit lângă fileu. Ce lovitură alegi?', var: ['lovitura înaltă, în fundul terenului', 'lovitura scurtă, lângă fileu', 'una direct în racheta lui'], corect: 'lovitura înaltă, în fundul terenului', bine: 'Bravo! Trimiți fluturașul acolo unde adversarul nu este.', rau: 'Adversarul e lângă fileu, deci fundul terenului e liber. Lovitura înaltă îl trimite acolo.' }, s: { obiecte: lum(LOV, 'l1') } },

  { cap: 2, c: 'B', poza: 'arata', t: 'La tenisul de masă, mingea trebuie să sară o dată pe partea ta, înainte s-o lovești: nu ai voie s-o lovești din zbor. Mâna liberă nu atinge masa. Dacă la serviciu mingea atinge fileul și apoi cade corect, serviciul se repetă.', s: { obiecte: lum(TM, ['m1', 'm2', 'm3']) } },
  { c: 'B', q: { text: 'La tenisul de masă, sprijini mâna liberă pe masă ca să ajungi la minge. Ce se întâmplă?', var: ['pierd punctul', 'câștig punctul', 'nu contează'], corect: 'pierd punctul', bine: 'Corect! Mâna liberă nu are voie să atingă masa.', rau: 'Atingerea mesei cu mâna liberă este greșeală: pierzi punctul.' }, s: { obiecte: lum(TM, 'm2') } },
  { c: 'B', poza: 'arata', t: 'La tenis, scorul e special: zero, cincisprezece, treizeci, patruzeci, ghem. Dacă amândoi au patruzeci, e egalitate. Cine câștigă punctul următor are avantaj, iar dacă îl câștigă și pe cel de după, câștigă ghemul. Setul are șase ghemuri câștigate, cu două diferență.', s: { obiecte: TEN } },
  { c: 'B', q: { text: 'La tenis ești în avantaj și câștigi punctul. Ce urmează?', var: ['câștig ghemul', 'egalitate', 'pierd ghemul'], corect: 'câștig ghemul', bine: 'Bravo! Două puncte la rând după egalitate aduc ghemul.', rau: 'Din avantaj, dacă mai câștigi un punct, câștigi ghemul.' }, s: { obiecte: lum(TEN, 'n4') } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă pierd punctul când sunt în avantaj?' },
  { c: 'B', poza: 'arata', t: 'Atunci scorul revine la egalitate și o luați de la capăt. Ghemul îl câștigă cine are două puncte în plus.', s: { obiecte: lum(TEN, 'n2') } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Și sporturile de sezon au reguli. La schi, cel care coboară din spate îl ocolește pe cel din față. Ne oprim doar pe marginea pârtiei, iar începătorii frânează cu plugul: vârfurile schiurilor apropiate, cozile depărtate.', s: { obiecte: lum(IARNA, ['i1', 'i2', 'i3']) } },
  { c: 'B', poza: 'arata', t: 'Pe sanie stăm așezați, cu picioarele înainte, niciodată cu capul înainte, și frânăm cu tălpile. Pe patinoar, toți patinează în aceeași direcție.', s: { obiecte: lum(IARNA, ['i4', 'i5']) } },
  { c: 'B', q: { text: 'Cum stai corect pe sanie?', var: ['așezat, cu picioarele înainte', 'culcat, cu capul înainte', 'în picioare'], corect: 'așezat, cu picioarele înainte', bine: 'Corect! Așa vezi în față și frânezi cu tălpile.', rau: 'Pe sanie stăm așezați, cu picioarele înainte. Cu capul înainte, o lovitură poate fi periculoasă.' }, s: { obiecte: lum(IARNA, 'i4') } },
  { c: 'B', poza: 'arata', t: 'La piscină facem duș înainte, purtăm cască de baie și nu alergăm pe marginea bazinului, pentru că e alunecos. Procedeele de înot sunt patru: craul, spate, bras și fluture.', s: { obiecte: lum(ALTE, ['ino', 'ino2']) } },
  { c: 'B', poza: 'arata', t: 'La șah, piesa pe care ai atins-o trebuie mutată, iar partida o câștigă cine dă șah-mat. La rugby, pasa cu mâna merge doar înapoi sau lateral, iar eseul înseamnă să pui mingea jos în terenul de țintă al adversarilor.', s: { obiecte: lum(ALTE, ['sah', 'sah2', 'rug', 'rug2']) } },
  { c: 'B', q: { text: 'La șah, ai atins o piesă, dar te-ai răzgândit. Ce faci?', var: ['trebuie s-o mut', 'mut alta', 'o pun la loc și aștept'], corect: 'trebuie s-o mut', bine: 'Bravo! Regula e: piesa atinsă, piesa mutată. De aceea gândim înainte să atingem.', rau: 'La șah, piesa atinsă trebuie mutată. Gândim întâi, apoi atingem piesa.' }, s: { obiecte: lum(ALTE, 'sah2') } },
  { c: 'C', poza: 'bucuros', t: 'Vara înot bras, iar iarna joc șah cu bunicul!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se numără punctele și regulile fiecărui sport.', s: { obiecte: [], card: { titlu: '⭐ Racheta și sporturile de sezon', randuri: ['Badminton: setul la 21; fluturașul pe linie e bun', 'Tenis de masă: setul la 11; mâna liberă nu atinge masa', 'Tenis: 15, 30, 40, ghem; egalitate, avantaj', 'Schi: cel din față are prioritate; frânez cu plugul', 'Sanie: cu picioarele înainte', 'Șah: piesa atinsă se mută; rugby: pasa înapoi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La badminton setul e la douăzeci și unu, iar linia e în teren. La tenisul de masă setul e la unsprezece. La tenis, după egalitate urmează avantajul, apoi ghemul. Pe sanie stăm cu picioarele înainte, iar la șah piesa atinsă se mută.' });
  return [
    e('🏸 La câte puncte se câștigă un set la badminton?', 'La câte puncte se câștigă un set la badminton?', 'douăzeci și unu', ['unsprezece', 'patruzeci']),
    e('La tenis, 40 – 40 se numește...', 'La tenis, patruzeci la patruzeci se numește...', 'egalitate', ['ghem', 'set']),
    e('La tenisul de masă, mâna liberă...', null, 'nu atinge masa', ['se sprijină pe masă', 'ține fileul']),
    e('Frânarea la schi, cu vârfurile apropiate și cozile depărtate, se numește...', null, 'plugul', ['săritura', 'slalomul']),
    e('La rugby, pasa cu mâna merge...', null, 'înapoi sau lateral', ['doar înainte', 'spre tribună']),
    e('Procedeul de înot cu fața în sus se numește...', null, 'spate', ['bras', 'fluture']),
    e('La badminton, atingi fileul cu racheta. Ce se întâmplă?', null, 'pierzi punctul', ['câștigi punctul', 'se repetă']),
  ];
}
