// Comunicare în limba română, clasa a II-a (varianta Completă): propoziția crescătoare, fără teoretizări – propoziția
// spune un gând întreg (literă mare, semn la sfârșit); numărăm cuvintele și aflăm locul fiecăruia (al câtelea cuvânt,
// și cuvintele mici se numără); creștem propoziția cu răspunsuri la ce? ce fel de? când? unde? cu cine? cu ce?;
// o micșorăm până la cine și ce face; o mutăm fără să schimbăm mesajul (primul cuvânt primește literă mare);
// punem în ordine cuvinte amestecate; capcane: cuvinte care nu se potrivesc, miezul scos, mutarea care schimbă
// cine face; aplicăm pe o imagine de iarnă. Propoziții de cel mult șase cuvinte. Profesor: Bipo.
import { FINAL, coloanaCuv, cu, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-propozitia-creste-complet', baza: 'cl2-propozitia-creste', titlu: 'Propoziția crescătoare', icon: '🌱', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-propozitia-creste'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ALBASTRU = '#bfdbfe', ROSU = '#fecaca';
// propoziția pe cartonașe, câte un cuvânt pe cartonaș, cu numărul de ordine dedesubt
const numarate = (p, cuv, y = 230, alt = {}) => randCuv(cuv.map((w, i) => [`${p}${i}`, w]), y, { m: 26, ...alt }).map((o, i) => ({ ...o, l: String(i + 1) }));
const BUNICA = numarate('b', ['Bunica', 'face', 'plăcinte', 'gustoase.']);
const desen = (e, y = 90) => ({ k: 'des', e, x: 312, y, m: 90 });
// Ana citește: propoziția care crește pas cu pas
const ANA = coloanaCuv([
  ['a1', 'Ana citește.'],
  ['a2', 'Ana citește povești.'],
  ['a3', 'Ana citește povești vesele.'],
  ['a4', 'Seara, Ana citește povești vesele.'],
], 150, { m: 24 }, 62);
const ANA_CART = [['c0', 'Seara,', 105], ['c1', 'Ana', 210], ['c2', 'citește', 315], ['c3', 'povești', 430], ['c4', 'vesele.', 540]]
  .map(([k, w, x]) => ({ k, w, box: true, m: 24, x, y: 240 }));
const URS = [desen('🐻💤'), { k: 'm1', w: 'Ursul doarme iarna.', box: true, m: 28, x: 312, y: 190 }, { k: 'm2', w: 'Iarna, ursul doarme.', box: true, bg: VERDE, m: 28, x: 312, y: 290 }];
const AMESTEC = [['x0', 'livadă', 110], ['x1', 'culeg', 220], ['x2', 'copiii', 320], ['x3', 'în', 410], ['x4', 'mere', 510]]
  .map(([k, w, x]) => ({ k, w, box: true, bg: GALBEN, m: 26, x, y: 220 }));
const ORDONAT = [['x2', 'Copiii', 110], ['x1', 'culeg', 220], ['x4', 'mere', 320], ['x3', 'în', 410], ['x0', 'livadă.', 510]]
  .map(([k, w, x]) => ({ k, w, box: true, bg: VERDE, m: 26, x, y: 220 }));
const IARNA = [
  { k: 'des', e: '⛄👧👦', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['i1', 'Copiii se joacă.'],
    ['i2', 'Copiii se joacă în parc.'],
    ['i3', 'Iarna, copiii se joacă în parc.'],
  ], 170, { m: 26 }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm din nou cu propoziția fermecată. Învățăm să numărăm cuvintele, să le punem în ordine, să creștem și să micșorăm propoziții.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi amintesc! Propoziția Ursul doarme a crescut până a ajuns în bârlog.' },
  { c: 'B', poza: 'arata', t: 'Exact! O propoziție spune un gând întreg. Începe cu literă mare și se termină cu un semn, de obicei cu punctul. Uite una: Pisica doarme.', s: { obiecte: [desen('🐱💤'), { k: 'ps', w: 'Pisica doarme.', box: true, bg: GALBEN, m: 34, x: 312, y: 250 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare cuvânt are locul lui. Numărăm cuvintele: Bunica face plăcinte gustoase. Sunt patru cuvinte. Primul este bunica, al doilea este face.', s: { obiecte: [desen('👵🥧'), ...cu(BUNICA, ['b0', 'b1'], { bg: GALBEN })] } },
  { c: 'B', q: { text: 'Al câtelea cuvânt este plăcinte?', rostit: 'Al câtelea cuvânt din propoziție este plăcinte?', var: ['al treilea', 'al doilea', 'al patrulea'], corect: 'al treilea', bine: 'Bravo! Bunica, face, plăcinte: plăcinte este al treilea cuvânt.', rau: 'Numărăm de la stânga: bunica este primul, face al doilea, plăcinte al treilea.' }, s: { obiecte: [desen('👵🥧'), ...BUNICA] } },
  { c: 'B', poza: 'arata', t: 'Acum creștem o propoziție. Pornim de la Ana citește: aflăm cine și ce face. Întrebăm ce citește? Povești. Ce fel de povești? Vesele.', s: { obiecte: [desen('👧📖', 70), ...cu(ANA.slice(0, 3), 'a3', { bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm când? Seara. Acum propoziția are cinci cuvinte: Seara, Ana citește povești vesele. Am pornit de la două cuvinte!', s: { obiecte: [desen('👧📖', 70), ...cu(ANA, 'a4', { bg: VERDE, lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Mai putem întreba cu cine? sau cu ce? Ana citește cu fratele ei. Tata scrie cu stiloul. Răspunsurile acestea fac propoziția și mai bogată.', s: { obiecte: [desen('👨✒️'), { k: 'q1', w: 'Ana citește cu fratele ei.', box: true, m: 26, x: 312, y: 210 }, { k: 'q2', w: 'Tata scrie cu stiloul.', box: true, m: 26, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Matei pictează cu pensula. Ce cuvinte răspund la întrebarea cu ce?', rostit: null, var: ['cu pensula', 'Matei', 'pictează'], corect: 'cu pensula', bine: 'Corect! Cu ce pictează Matei? Cu pensula.', rau: 'Matei spune cine, pictează spune ce face. La întrebarea cu ce răspunde: cu pensula.' }, s: { obiecte: [desen('👦🎨'), { k: 'q1', w: 'Matei pictează cu pensula.', box: true, bg: GALBEN, m: 28, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Acum micșorăm. Scoatem cuvintele care spun când și ce fel de. Rămâne miezul propoziției: Ana citește povești. Mesajul principal a rămas.', s: { obiecte: [desen('👧📖'), ...cu(ANA_CART, ['c0', 'c4'], { tai: true, bg: ROSU })] } },
  { c: 'B', poza: 'arata', t: 'Putem și muta cuvintele fără să schimbăm mesajul. Când mutăm un cuvânt pe primul loc, el primește literă mare. Iar ursul, care nu mai e primul, se scrie cu literă mică.', s: { obiecte: URS } },
  { c: 'B', q: { text: 'Noi plecăm mâine. Mutăm cuvântul mâine la început. Ce cuvânt primește literă mare?', rostit: null, var: ['mâine', 'noi', 'plecăm'], corect: 'mâine', bine: 'Bravo! Mâine, noi plecăm. Primul cuvânt se scrie mereu cu literă mare.', rau: 'Cuvântul mâine ajunge primul, deci primește literă mare: Mâine, noi plecăm. Noi devine cu literă mică.' }, s: { obiecte: [desen('🧳'), { k: 'm1', w: 'Noi plecăm mâine.', box: true, m: 28, x: 312, y: 250 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Am amestecat cuvintele unei propoziții: livadă, culeg, copiii, în, mere. Pune-le în ordine, ca să aibă înțeles.', s: { obiecte: [desen('🍎🧺'), ...AMESTEC] } },
  { c: 'C', poza: 'gandeste', t: 'Încerc: Mere culeg copiii în livadă.' },
  { c: 'B', poza: 'arata', t: 'Se înțelege, dar sună ciudat. E mai limpede dacă începem cu cine și ce face: Copiii culeg mere în livadă. Cinci cuvinte, cu literă mare la început și punct la sfârșit.', s: { obiecte: [desen('🍎🧺'), ...ORDONAT] } },
  { c: 'B', q: { text: 'Ce propoziție formăm cu toate cuvintele: zboară, rândunica, sus?', rostit: null, var: ['Rândunica zboară sus.', 'Rândunica zboară.', 'Rândunica sus.'], corect: 'Rândunica zboară sus.', bine: 'Corect! Am folosit toate cele trei cuvinte, iar propoziția are înțeles.', rau: 'Trebuie să folosim toate cuvintele: Rândunica zboară sus. Celelalte au pierdut un cuvânt.' }, s: { obiecte: [desen('🐦'), ...randCuv([['x0', 'zboară'], ['x1', 'rândunica'], ['x2', 'sus']], 250, { m: 28, bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Acum crește tu o propoziție. Pornim de la două cuvinte: Câinele latră.', s: { obiecte: [desen('🐕'), { k: 'cn', w: 'Câinele latră.', box: true, bg: GALBEN, m: 30, x: 312, y: 250 }] } },
  { c: 'C', poza: 'bucuros', t: 'Câinele latră. Câinele mic latră. Câinele mic latră la poștaș!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai adăugat ce fel de câine este și la cine latră. Propoziția ta are cinci cuvinte.', s: { obiecte: [desen('🐕📮'), ...numarate('k', ['Câinele', 'mic', 'latră', 'la', 'poștaș.'], 250, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Ce întrebare am pus când am adăugat cuvântul mic?', rostit: null, var: ['ce fel de', 'unde', 'când'], corect: 'ce fel de', bine: 'Bravo! Ce fel de câine? Un câine mic.', rau: 'Mic ne spune cum este câinele. Întrebarea este: ce fel de câine?' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele adăugate trebuie să se potrivească. Ursul doarme în bârlog are sens. Ursul doarme în frigider? Se poate scrie, dar e o glumă, nu o propoziție potrivită.', s: { obiecte: [desen('🐻'), { k: 'g1', w: 'Ursul doarme în bârlog.', box: true, bg: VERDE, m: 26, x: 312, y: 210 }, { k: 'g2', w: 'Ursul doarme în frigider.', box: true, bg: ROSU, tai: true, m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când micșorăm, nu scoatem miezul. Dacă din Ana citește povești scoatem citește, rămâne Ana povești. Nu mai știm ce face Ana!', s: { obiecte: [desen('👧❓'), ...cu(ANA_CART.slice(1, 4).map((o) => (o.k === 'c3' ? { ...o, w: 'povești.' } : o)), 'c2', { tai: true, bg: ROSU })] } },
  { c: 'B', q: { text: 'Ce cuvânt putem scoate fără să stricăm propoziția? Fluturele colorat zboară.', rostit: 'Ce cuvânt putem scoate fără să stricăm propoziția: Fluturele colorat zboară.', var: ['colorat', 'fluturele', 'zboară'], corect: 'colorat', bine: 'Corect! Rămâne: Fluturele zboară. Știm în continuare cine și ce face.', rau: 'Fluturele spune cine, zboară spune ce face: ele rămân. Colorat poate pleca.' }, s: { obiecte: [desen('🦋'), ...numarate('f', ['Fluturele', 'colorat', 'zboară.'], 250)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: după ce mutăm cuvintele, verificăm dacă mesajul a rămas același. Mihai o ajută pe Ioana. Ioana îl ajută pe Mihai. Acum ajută altcineva!', s: { obiecte: [desen('🤝'), { k: 'h1', w: 'Mihai o ajută pe Ioana.', box: true, m: 26, x: 312, y: 210 }, { k: 'h2', w: 'Ioana îl ajută pe Mihai.', box: true, bg: GALBEN, m: 26, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Care propoziție are același mesaj ca: Bunicul udă florile dimineața.', rostit: 'Care propoziție are același mesaj ca propoziția: Bunicul udă florile dimineața.', var: ['Dimineața, bunicul udă florile.', 'Bunicul udă florile seara.', 'Bunicul taie florile.'], corect: 'Dimineața, bunicul udă florile.', bine: 'Bravo! Am mutat doar cuvântul dimineața. Cine, ce face și când au rămas la fel.', rau: 'Seara schimbă momentul, iar taie schimbă ce face bunicul. Doar Dimineața, bunicul udă florile are același mesaj.' }, s: { obiecte: [desen('👴🌷'), { k: 'h1', w: 'Bunicul udă florile dimineața.', box: true, m: 26, x: 312, y: 250 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm pe o imagine de iarnă: niște copii fac un om de zăpadă. Pornim de la propoziția Copiii se joacă. Întrebăm unde, apoi când.', s: { obiecte: IARNA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Unde? În parc. Când? Iarna. Propoziția a crescut: Iarna, copiii se joacă în parc.', s: { obiecte: cu(IARNA, 'i3', { bg: VERDE, lumina: true }) } },
  { c: 'B', q: { text: 'Câte cuvinte are propoziția: Iarna, copiii se joacă în parc.', rostit: 'Câte cuvinte are propoziția: Iarna, copiii se joacă în parc?', var: ['șase', 'cinci', 'patru'], corect: 'șase', bine: 'Bravo! Iarna, copiii, se, joacă, în, parc: șase cuvinte. Și cuvintele mici, ca se și în, se numără.', rau: 'Numără fiecare cuvânt: iarna, copiii, se, joacă, în, parc. Sunt șase, pentru că se numără și cuvintele mici.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să spun ce se întâmplă în orice imagine. Întâi cine și ce face, apoi unde, când și cum!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu propoziția crescătoare.', s: { obiecte: [], card: { titlu: '⭐ Propoziția crescătoare', randuri: ['Propoziția spune un gând întreg: literă mare la început, semn la sfârșit.', 'Numărăm toate cuvintele, și pe cele mici, ca în sau la.', 'Creștem cu răspunsuri la: ce? ce fel de? când? unde? cu cine?', 'Micșorăm, dar păstrăm cine și ce face.', 'Mutăm cuvintele fără să schimbăm mesajul; primul cuvânt are literă mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă: cine? ce face? ce? ce fel de? unde? când?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte cuvinte are propoziția: Mama gătește supă.', 'Câte cuvinte are propoziția: Mama gătește supă?', 'trei', ['patru', 'două'], 'Numără fiecare cuvânt, de la stânga la dreapta.'),
    b('Ce cuvinte arată unde? Pisica doarme pe pernă.', 'Ce cuvinte arată unde, în propoziția: Pisica doarme pe pernă.', 'pe pernă', ['doarme', 'pisica']),
    b('Care propoziție a crescut din: Copilul cântă.', 'Care propoziție a crescut din propoziția: Copilul cântă.', 'Copilul cântă vesel.', ['Copilul vesel.', 'Vesel cântă.'], 'Păstrăm cine și ce face, apoi adăugăm cuvinte noi.'),
    // mediu
    e('Al câtelea cuvânt este zboară? Vrabia mică zboară repede.', 'Al câtelea cuvânt este zboară, în propoziția: Vrabia mică zboară repede.', 'al treilea', ['al doilea', 'al patrulea'], 'Numără de la primul cuvânt, cel cu literă mare.'),
    e('Ce cuvinte răspund la cu cine? Ioana merge cu bunicul la piață.', 'Ce cuvinte răspund la întrebarea cu cine, în propoziția: Ioana merge cu bunicul la piață.', 'cu bunicul', ['la piață', 'Ioana']),
    e('Ce propoziție formăm cu toate cuvintele: frunzele, toamna, cad?', null, 'Toamna, frunzele cad.', ['Frunzele cad.', 'Toamna cad.'], 'Folosește toate cuvintele și verifică dacă propoziția are înțeles.'),
    // de gândire
    e('Ce cuvânt NU putem scoate? Vulpea vicleană fuge repede.', 'Ce cuvânt nu putem scoate din propoziția: Vulpea vicleană fuge repede.', 'fuge', ['vicleană', 'repede'], 'Păstrăm mereu cine și ce face.'),
    e('Care propoziție are alt mesaj decât: Pisica privește peștișorul.', 'Care propoziție are alt mesaj decât propoziția: Pisica privește peștișorul.', 'Peștișorul privește pisica.', ['Peștișorul e privit de pisică.'], 'Verifică cine face acțiunea după ce s-au mutat cuvintele.'),
  ];
}
