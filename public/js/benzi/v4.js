// ⚡ Kooli Fulger · Volumul 4 (clasa a III-a): „Furtuna de litere”.
// După ce timpul pornește din nou (volumul 3), literele zboară din cărți și orașul uită să citească. Vinovatul este
// Vârtejul Încurcă-Lume, care nu știe să citească și îi e rușine. Kooli, Zum, Bombănel, Ana și Matei îl învață.
// Ce învață copiii pe drum (clasa a III-a): alfabetul (treizeci și una de litere), ordinea alfabetică și dicționarul,
// semnele de punctuație, sinonimele și antonimele, scrisoarea, vocalele, consoanele și silabele, cum se naște vântul,
// înmulțirea, părțile de vorbire (substantiv, verb, adjectiv), rima. Pagini cu 2–3 panouri, casete, dialog.
const K = (e, x, y, m, rest = {}) => ({ p: 'kooli', e, x, y, m, ...rest });
const KE = (e, x, y, m, rest = {}) => K(e, x, y, m, { erou: true, ...rest });
const Z = (e, x, y, m, rest = {}) => ({ p: 'zum', e, x, y, m, ...rest });
const B = (e, x, y, m, rest = {}) => ({ p: 'bombanel', e, x, y, m, ...rest });
const U = (e, x, y, m, rest = {}) => ({ p: 'umbrel', e, x, y, m, ...rest });
const M = (p, e, x, y, m, rest = {}) => ({ p, e, x, y, m, ...rest });
const E = (em, x, y, m, rest = {}) => ({ em, x, y, m, ...rest });
const ANA = (x, y = 90, m = 24, rest = {}) => E('👧', x, y, m, rest);
const MATEI = (x, y = 90, m = 24, rest = {}) => E('🧒', x, y, m, rest);
// Vârtejul Încurcă-Lume: o pâlnie de vânt cu fața lui (două „actori”: vârtejul, apoi fața; balonul se leagă de vârtej).
const V = (x, y, m, fata = '🙂', rest = {}) => [E('🌪️', x, y, m, rest), E(fata, x, y - m * 0.42, m * 0.26, rest)];
// Baloanele lungi ale personajelor de lângă margine se mută puțin spre mijloc, ca să nu iasă din panou.
function laMijloc(episoade) {
  for (const ep of episoade) {
    for (const p of ep.panouri.flatMap((x) => x.grila || [x])) {
      for (const b of p.baloane || []) {
        const a = p.actori[b.a];
        const lat = Math.min(46, b.t.length * 1.5 + 5);
        const x = Math.max(16, Math.min(84, a.x + (b.dx || 0)));
        const min = lat / 2 + 1;
        if (x < min) b.dx = (b.dx || 0) + Math.round(min - x);
        else if (x > 100 - min) b.dx = (b.dx || 0) - Math.round(x - (100 - min));
      }
    }
  }
  return episoade;
}

export default laMijloc([
  {
    id: 'kf4-01', nr: 1, icon: '🔤', titlu: 'Literele zburătoare',
    panouri: [
      { loc: 'piata', actori: [M('clepsi', 'fericit', 22, 92, 38), E('🐭', 44, 92, 12, { a: 'sare' }), KE('fericit', 76, 92, 44)], sunet: 'TIC-TAC!', sunetPoz: [50, 22],
        caseta: 'Orașul Isteț. Ceasul cel mare merge din nou.', text: 'Timpul a pornit iar, așa că toată lumea sărbătorește în piață.',
        baloane: [{ a: 0, t: 'Ce bine că orele curg din nou!' }] },
      { grila: [
        { loc: 'biblioteca', actori: [M('bipo', 'curios', 40, 92, 42), E('📖', 70, 86, 16, { a: 'tremura' })], caseta: 'În același timp, la bibliotecă…',
          baloane: [{ a: 0, t: 'Ce ciudat… cărțile foșnesc singure.', fel: 'gand' }] },
        { loc: 'biblioteca', actori: [E('📖', 50, 88, 18, { a: 'tremura' }), E('A', 36, 50, 12, { a: 'pluteste' }), E('M', 58, 40, 12, { a: 'pluteste', intarziere: 0.4 }), E('Ș', 74, 56, 12, { a: 'pluteste', intarziere: 0.8 })],
          sunet: 'FÂL-FÂL!', sunetPoz: [80, 22], text: 'Deodată, literele ies din cărți și își iau zborul!' },
      ] },
      { loc: 'oras', actori: [ANA(22, 92, 26), MATEI(78, 92, 26), E('M', 30, 30, 9, { a: 'pleaca-dr' }), E('T', 46, 22, 9, { a: 'pleaca-dr', intarziere: 0.3 }), E('Ș', 62, 34, 9, { a: 'pleaca-dr', intarziere: 0.6 }), E('R', 40, 40, 8, { a: 'pleaca-dr', intarziere: 0.9 })],
        text: 'Literele zboară peste oraș ca un stol de păsări.',
        baloane: [{ a: 0, t: 'Uite! Un M și un T!' }, { a: 1, t: 'Și un Ș cu codiță!' }] },
      { grila: [
        { loc: 'brutarie', actori: [E('👨‍🍳', 70, 92, 30)], decor: [['RUTBĂRIE', 38, 40, 9]], text: 'Literele cad la loc, dar în altă ordine.',
          baloane: [{ a: 0, t: 'Pe firma mea scrie „Rutbărie”!' }] },
        { loc: 'scoala', actori: [M('cifo', 'ganditor', 82, 92, 36)], decor: [['MTAEMATICĂ', 40, 70, 7]], text: 'La școală, tabla domnului Cifo arată ciudat.',
          baloane: [{ a: 0, t: '„Mtaematică”? Asta nu se aseamănă cu nimic!' }] },
        { loc: 'oras', actori: [M('semi', 'trist', 50, 92, 38)], text: 'Pe străzi, indicatoarele s-au încurcat.',
          baloane: [{ a: 0, t: 'Pe unde e gara? Nu mai înțeleg nimic!' }] },
      ] },
      { loc: 'oras', actori: [KE('bravo', 46, 80, 44, { a: 'fulger' })], efect: 'viteza', sunet: 'ZUUM!', sunetPoz: [78, 24],
        text: 'Kooli Fulger pornește după literele fugare.', baloane: [{ a: 0, t: 'Repede, dar cu grijă!', fel: 'striga', dx: -10 }] },
      { grila: [
        { loc: 'cer', actori: [KE('curios', 34, 82, 40, { a: 'pluteste' }), E('R', 66, 50, 12, { a: 'leagana' })], text: 'Le prinde una câte una, cu mare atenție.',
          baloane: [{ a: 0, t: 'Te-am prins, micuțule R!' }] },
        { loc: 'brutarie', actori: [E('👨‍🍳', 24, 92, 30), KE('fericit', 70, 92, 40)], decor: [['BRUTĂRIE', 50, 40, 9]], text: 'Kooli pune literele înapoi, în ordinea cea bună.',
          baloane: [{ a: 0, t: 'Acum scrie din nou „Brutărie”. Mulțumesc!' }] },
      ] },
      { loc: 'cer', actori: [KE('curios', 24, 88, 40), ...V(70, 84, 46, '😳', { a: 'pluteste' }), E('A', 56, 36, 7, { a: 'leagana' }), E('B', 86, 30, 7, { a: 'leagana' }), E('C', 62, 56, 7, { a: 'leagana' })],
        text: 'Sus, pe cer, ceva se învârte și adună litere.', baloane: [{ a: 0, t: 'Hei! Tu cine ești?' }] },
      { grila: [
        { loc: 'cer', actori: [...V(60, 80, 44, '😳', { a: 'pleaca-dr' }), E('🔤', 40, 50, 10, { a: 'pleaca-dr' })], sunet: 'VUUUU!', sunetPoz: [30, 24],
          text: 'Dar vârtejul fuge, cu o mulțime de litere după el.' },
        { loc: 'cer', actori: [KE('trist', 30, 86, 40, { slab: true }), Z('mirat', 72, 64, 18)],
          baloane: [{ a: 0, t: 'Prea repede… nu-l mai ajung.' }, { a: 1, t: 'Ai zburat toată ziua. Puterea ta a obosit.' }] },
      ] },
      { loc: 'biblioteca', actori: [M('bipo', 'trist', 50, 92, 42), ANA(20, 92, 24), MATEI(82, 92, 24)], decor: [['📖', 66, 86, 12]], caseta: 'Seara, la bibliotecă…',
        text: 'Cărțile au rămas cu paginile goale.', baloane: [{ a: 0, t: 'Fără litere, poveștile tac.' }] },
      { loc: 'casa-noapte', actori: [KE('ganditor', 40, 92, 46, { slab: true }), Z('mirat', 70, 58, 18, { a: 'pluteste' })], zoom: true,
        text: 'Cine are nevoie de atâtea litere? Și de ce?', baloane: [{ a: 0, t: 'Vârtejul acela… avea ochii triști.', fel: 'gand' }] },
    ],
  },
  {
    id: 'kf4-02', nr: 2, icon: '📚', titlu: 'Orașul care a uitat să citească',
    panouri: [
      { loc: 'oras', actori: [ANA(24, 92, 26), MATEI(76, 92, 26), E('🚌', 50, 92, 22)], caseta: 'A doua zi, în Orașul Isteț…',
        text: 'Pe toate firmele și pe toate cărțile lipsesc litere.', baloane: [{ a: 0, t: 'Pe autobuz lipsesc jumătate din litere!' }, { a: 1, t: 'Unde merge oare?' }] },
      { grila: [
        { loc: 'piata', actori: [M('banu', 'trist', 40, 92, 38), E('🏷️', 70, 70, 12)], text: 'Vânzătorii nu mai pot citi etichetele.' },
        { loc: 'scoala', actori: [M('cifo', 'ganditor', 82, 92, 36)], decor: [['5 + 7 = ?', 40, 70, 8]], text: 'Din problema de pe tablă au rămas doar numerele.',
          baloane: [{ a: 0, t: 'Dar ce trebuie să aflăm?' }] },
        { loc: 'oras', actori: [E('👵', 46, 92, 28), E('✉️', 64, 86, 14, { a: 'leagana' })], text: 'Bunica Lina are o scrisoare, dar nu o poate citi.' },
      ] },
      { loc: 'casa', actori: [K('trist', 40, 94, 46, { slab: true }), Z('fericit', 70, 62, 18, { a: 'pluteste' })], text: 'Kooli este încă obosit după ziua de ieri.',
        baloane: [{ a: 0, t: 'Zum, nu mai am putere nici să zbor.', dx: -8 }, { a: 1, t: 'Atunci trebuie să afli ceva nou!', dx: 6 }] },
      { loc: 'scoala', actori: [ANA(20, 92, 26), K('curios', 80, 94, 42, { slab: true }), MATEI(36, 92, 26)], decor: [['A Ă Â B C', 58, 70, 7]],
        text: 'Ana și Matei sunt acum în clasa a treia. Îl iau pe Kooli cu ei la școală.', baloane: [{ a: 0, t: 'Hai să-ți arătăm alfabetul nostru!' }] },
      { grila: [
        { loc: 'scoala', actori: [ANA(18, 92, 28), K('curios', 84, 94, 40, { slab: true })], decor: [['A B C … Z', 52, 70, 7]],
          baloane: [{ a: 0, t: 'Alfabetul limbii române are treizeci și una de litere.', dx: 14, dy: -8 }] },
        { loc: 'scoala', actori: [MATEI(82, 92, 28), K('curios', 18, 94, 40, { slab: true })], decor: [['Ă Â Î Ș Ț', 48, 70, 7]],
          baloane: [{ a: 0, t: 'Cinci dintre ele au semne mici: ă, â, î, ș și ț.', dx: -14, dy: -8 }] },
      ] },
      { loc: 'scoala', actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 24],
        text: 'Kooli a aflat ceva nou. Puterea lui revine!', baloane: [{ a: 0, t: 'Treizeci și una de litere! Le țin minte pe toate!', fel: 'striga', dx: -22 }] },
      { loc: 'brutarie', actori: [E('👨‍🍳', 72, 92, 32), E('📜', 44, 80, 14)], caseta: 'Între timp, la brutărie…',
        text: 'Brutarul trebuie să facă tortul pentru serbarea școlii.', baloane: [{ a: 0, t: 'Rețeta mea a pierdut litere. Ce scrie aici?' }] },
      { grila: [
        { loc: 'brutarie', actori: [MATEI(78, 92, 28)], decor: [['FĂ_INĂ', 38, 46, 9]], baloane: [{ a: 0, t: 'Lipsește litera R. Este „făină”!', dx: -10 }] },
        { loc: 'brutarie', actori: [ANA(78, 92, 28)], decor: [['ZA_ĂR', 38, 46, 9]], baloane: [{ a: 0, t: 'Aici lipsește H. Este „zahăr”, nu „sare”!', dx: -10 }] },
        { loc: 'brutarie', actori: [E('👨‍🍳', 50, 92, 32, { a: 'sare' })], text: 'Ce noroc! Era să pună sare în tort.', baloane: [{ a: 0, t: 'Un tort sărat? Brrr! Mulțumesc, copii!' }] },
      ] },
      { loc: 'piata', actori: [ANA(24, 90, 24, { a: 'sare' }), E('🎂', 36, 90, 18), MATEI(76, 90, 24, { a: 'sare' })], efect: 'inimi', centru: [50, 40],
        text: 'La serbare, toată școala mănâncă din tortul cel dulce.' },
      { grila: [
        { loc: 'cer-noapte', actori: [KE('curios', 50, 66, 38, { a: 'zboara' })], efect: 'lumina', centru: [50, 46], text: 'Noaptea, Kooli zboară să afle unde s-au dus literele.' },
        { loc: 'munte', actori: [KE('ganditor', 22, 92, 38), E('L', 50, 92, 7), E('Ș', 62, 90, 7), E('O', 74, 88, 7)], text: 'În zori, pe deal, găsește o cărare de litere căzute.',
          baloane: [{ a: 0, t: 'Cineva le-a pierdut în grabă…', fel: 'gand', dx: 8 }] },
      ] },
    ],
  },
  {
    id: 'kf4-03', nr: 3, icon: '📖', titlu: 'Dicționarul gol',
    panouri: [
      { loc: 'biblioteca', actori: [M('bipo', 'trist', 40, 92, 42), E('📕', 72, 88, 18)], caseta: 'La bibliotecă, Bipo are o problemă mare.',
        text: 'Dicționarul cel mare al orașului este gol.', baloane: [{ a: 0, t: 'Fără dicționar, nimeni nu află ce înseamnă un cuvânt.' }] },
      { grila: [
        { loc: 'biblioteca', actori: [], decor: [['MĂR', 20, 90, 7], ['CASĂ', 44, 94, 7], ['NOR', 64, 88, 7], ['ALBINĂ', 82, 96, 7], ['MARE', 34, 80, 6], ['MELC', 70, 78, 6]],
          text: 'Pe jos stau grămadă sute de cuvinte.' },
        { loc: 'biblioteca', actori: [KE('bravo', 50, 90, 40, { a: 'alearga' })], efect: 'viteza', text: 'Kooli ar vrea să le pună repede la loc.',
          baloane: [{ a: 0, t: 'Le pun pe toate înapoi, cât ai zice „fulger”!' }] },
      ] },
      { loc: 'biblioteca', actori: [KE('curios', 24, 92, 42), M('bipo', 'ganditor', 76, 92, 42)], text: 'Dar în ce ordine? Într-un dicționar, cuvintele nu stau oricum.',
        baloane: [{ a: 1, t: 'Cuvintele din dicționar stau în ordine alfabetică.' }] },
      { grila: [
        { loc: 'biblioteca', actori: [ANA(80, 92, 28)], decor: [['ALBINĂ', 18, 70, 6], ['BRAD', 36, 70, 6], ['CASĂ', 52, 70, 6]],
          baloane: [{ a: 0, t: 'Întâi cuvintele cu A, apoi cu B, apoi cu C.', dx: -16 }] },
        { loc: 'biblioteca', actori: [MATEI(80, 92, 28)], decor: [['MARE', 18, 70, 6], ['MĂR', 34, 70, 6], ['MELC', 50, 70, 6]],
          baloane: [{ a: 0, t: 'Dacă încep la fel, ne uităm la a doua literă.', dx: -16 }] },
        { loc: 'biblioteca', actori: [KE('ganditor', 50, 92, 40)], text: 'Mare, măr, melc. A, ă, e: exact ca în alfabet!' },
      ] },
      { loc: 'biblioteca', actori: [KE('bravo', 44, 94, 52, { a: 'creste' }), Z('fericit', 74, 50, 18, { a: 'sare' })], efect: 'scantei lumina', centru: [44, 40], sunet: 'ZING!', sunetPoz: [80, 24],
        text: 'Kooli a înțeles ordinea alfabetică. Iar ce afli nou îi dă energie!' },
      { grila: [
        { loc: 'biblioteca', actori: [KE('fericit', 50, 80, 38, { a: 'pluteste' }), E('📄', 24, 50, 8, { a: 'leagana' }), E('📄', 78, 44, 8, { a: 'leagana' })], efect: 'viteza', sunet: 'FÂȘ-FÂȘ!', sunetPoz: [76, 24],
          text: 'Acum lucrează repede și cu grijă, literă cu literă.' },
        { loc: 'biblioteca', actori: [ANA(20, 90, 24, { a: 'sare' }), M('bipo', 'fericit', 50, 92, 40), MATEI(80, 90, 24, { a: 'sare' })], text: 'Până seara, dicționarul este din nou plin.',
          baloane: [{ a: 1, t: 'De la A la Z, nu lipsește nimic!' }] },
      ] },
      { loc: 'biblioteca', actori: [M('bipo', 'curios', 34, 92, 42), E('📄', 64, 80, 16, { a: 'leagana' })], text: 'Dar între pagini, Bipo găsește o foaie ciudată.',
        baloane: [{ a: 0, t: 'Cineva a scris aici… dar literele sunt toate amestecate.' }] },
      { grila: [
        { loc: 'biblioteca', actori: [MATEI(80, 92, 28)], decor: [['SCETIC', 22, 70, 7], ['TECSIC', 46, 70, 7]], text: 'Pe foaie, același cuvânt este scris de multe ori, mereu încurcat.',
          baloane: [{ a: 0, t: 'Parcă cineva încearcă să scrie, dar nu știe cum.', fel: 'gand', dx: -14 }] },
        { loc: 'biblioteca', actori: [KE('ganditor', 50, 92, 42)], baloane: [{ a: 0, t: 'Oare vârtejul vrea să ne spună ceva?', fel: 'gand' }] },
      ] },
      { loc: 'casa-noapte', actori: [KE('curios', 26, 92, 42), B('mirat', 72, 56, 34, { a: 'pluteste' })], caseta: 'Târziu, la fereastra lui Kooli…',
        baloane: [{ a: 1, t: 'Kooli! Pe deal, vântul plânge în fiecare noapte.' }, { a: 0, t: 'Mâine mergem acolo. Împreună.' }] },
    ],
  },
  {
    id: 'kf4-04', nr: 4, icon: '❓', titlu: 'Semnele fugite',
    panouri: [
      { loc: 'oras', actori: [ANA(20, 92, 24), KE('fericit', 44, 92, 40), MATEI(64, 92, 24), B('fericit', 82, 56, 26, { a: 'pluteste' })], caseta: 'Dimineața, prietenii pornesc spre deal.',
        text: 'Bombănel le arată drumul de sus.', baloane: [{ a: 3, t: 'Pe aici! Și mergeți pe trotuar!' }] },
      { grila: [
        { loc: 'oras', actori: [M('semi', 'trist', 20, 92, 36), E('🚸', 72, 90, 16)], decor: [['NU TRECEȚI AȘTEPTAȚI', 54, 50, 6]],
          text: 'La trecerea de pietoni, panoul a rămas fără semne de punctuație.' },
        { loc: 'oras', actori: [MATEI(20, 92, 28), ANA(80, 92, 28)],
          baloane: [{ a: 0, t: 'Scrie „Nu, treceți!”?' }, { a: 1, t: 'Sau „Nu treceți! Așteptați.”?' }] },
      ] },
      { loc: 'oras', actori: [M('semi', 'ganditor', 50, 92, 44)], text: 'Semi, paznicul trecerii de pietoni, îi oprește pe toți.',
        baloane: [{ a: 0, t: 'Fără semne, aceleași cuvinte pot spune lucruri diferite. Stați pe loc!' }] },
      { grila: [
        { loc: 'oras', actori: [KE('curios', 50, 92, 40)], baloane: [{ a: 0, t: 'Deci semnele de punctuație ne ajută să citim corect?' }] },
        { loc: 'oras', actori: [ANA(26, 92, 28)], decor: [['.   ?', 74, 92, 18]], baloane: [{ a: 0, t: 'Da! Punctul încheie propoziția. Semnul întrebării arată o întrebare.' }] },
        { loc: 'oras', actori: [MATEI(26, 92, 28)], decor: [[',   !', 74, 92, 18]], baloane: [{ a: 0, t: 'Virgula face o pauză mică. Semnul exclamării arată o emoție.' }] },
      ] },
      { loc: 'oras', actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 24],
        text: 'Kooli a aflat ceva nou, iar energia lui crește.', baloane: [{ a: 0, t: 'Atunci aduc eu semnele înapoi!', fel: 'striga', dx: -24 }] },
      { loc: 'munte', actori: [...V(60, 90, 48, '🤔', { a: 'leagana' }), E('?', 36, 40, 12, { a: 'leagana' }), E('!', 84, 36, 12, { a: 'leagana' }), E(',', 44, 60, 12, { a: 'pluteste' })],
        text: 'Pe deal, vârtejul se joacă cu semnele de punctuație.', baloane: [{ a: 0, t: 'Semnul ăsta e un cârlig? Sau o ureche?', fel: 'gand', dx: 10 }] },
      { grila: [
        { loc: 'munte', actori: [KE('fericit', 22, 92, 38), ...V(72, 90, 44, '😳', { a: 'tremura' })],
          baloane: [{ a: 0, t: 'Bună! Noi suntem prieteni. Cum te cheamă?', dx: 6 }] },
        { loc: 'munte', actori: [...V(50, 90, 48, '😳', { a: 'tremura' })], sunet: 'VUUUU!', sunetPoz: [20, 30],
          baloane: [{ a: 0, t: 'Nu vă uitați la mine!', fel: 'striga' }] },
      ] },
      { loc: 'munte', actori: [...V(70, 88, 44, '😳', { a: 'pleaca-dr' }), E('?', 30, 82, 10, { a: 'cade' }), E('!', 46, 84, 10, { a: 'cade', intarziere: 0.3 }), E(',', 58, 86, 10, { a: 'cade', intarziere: 0.6 })],
        text: 'Vârtejul fuge și lasă în urmă toate semnele.' },
      { grila: [
        { loc: 'oras', actori: [KE('bravo', 40, 80, 38, { a: 'fulger' }), E('!', 70, 50, 10), E('.', 80, 50, 10)], efect: 'viteza', text: 'Kooli duce fiecare semn la locul lui.' },
        { loc: 'oras', actori: [M('semi', 'fericit', 20, 92, 36)], decor: [['NU TRECEȚI! AȘTEPTAȚI.', 56, 50, 6]], text: 'Acum panoul spune clar: „Nu treceți! Așteptați.”' },
      ] },
      { grila: [
        { loc: 'munte', actori: [KE('curios', 22, 92, 38), B('mirat', 74, 64, 30)],
          baloane: [{ a: 1, t: 'L-am auzit pe vârtej. Nu e supărat.', dx: -4 }, { a: 0, t: 'Atunci de ce fuge?' }] },
        { loc: 'munte', actori: [B('trist', 50, 70, 40)], zoom: true, baloane: [{ a: 0, t: 'Cred că e rușinat. Și eu am fost așa, cândva.' }] },
      ] },
    ],
  },
  {
    id: 'kf4-05', nr: 5, icon: '🔄', titlu: 'Cuvinte pe dos',
    panouri: [
      { loc: 'biblioteca', actori: [M('bipo', 'trist', 50, 92, 40), ANA(20, 90, 24, { a: 'sare' }), MATEI(82, 90, 24, { a: 'sare' })], decor: [['GĂLĂGIE', 50, 26, 8]], sunet: 'LA-LA!', sunetPoz: [80, 54],
        caseta: 'A doua zi, la bibliotecă…', text: 'Pe ușă scrie „Gălăgie”, în loc de „Liniște”. Toată lumea face zarvă!',
        baloane: [{ a: 0, t: 'Vă rog… mai încet!', fel: 'striga' }] },
      { grila: [
        { loc: 'brutarie', actori: [E('👨‍🍳', 76, 92, 30), E('🔥', 38, 92, 16)], decor: [['RECE', 38, 52, 8]], text: 'La brutărie, pe cuptorul fierbinte scrie „rece”.' },
        { loc: 'piata', actori: [M('banu', 'trist', 30, 92, 36)], decor: [['ÎNCHIS', 82, 50, 7]], text: 'Magazinul este deschis, dar pe ușă scrie „închis”.' },
        { loc: 'parc', actori: [ANA(40, 92, 28)], decor: [['IEȘIRE', 64, 56, 7]], text: 'La parc, intrarea a devenit ieșire.', baloane: [{ a: 0, t: 'Intru sau ies?' }] },
      ] },
      { loc: 'oras', actori: [KE('ganditor', 36, 92, 44), Z('mirat', 70, 56, 18, { a: 'pluteste' })], text: 'Cuvintele nu au dispărut. Au fost puse pe dos.',
        baloane: [{ a: 0, t: 'Cald și rece, deschis și închis… ce au în comun?', fel: 'gand', dx: -4 }] },
      { grila: [
        { loc: 'scoala', actori: [ANA(18, 92, 28)], decor: [['CALD – RECE', 56, 70, 7]], baloane: [{ a: 0, t: 'Sunt antonime: cuvinte cu înțeles opus.', dx: 16, dy: -8 }] },
        { loc: 'scoala', actori: [MATEI(82, 92, 28)], decor: [['LINIȘTE – TĂCERE', 44, 70, 6]], baloane: [{ a: 0, t: '„Liniște” și „tăcere” sunt sinonime: au înțeles asemănător.', dx: -16, dy: -8 }] },
      ] },
      { loc: 'scoala', actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 24],
        text: 'Kooli învață despre sinonime și antonime. Energia lui strălucește!', baloane: [{ a: 0, t: 'Acum știu ce trebuie întors pe partea cealaltă!', dx: -22 }] },
      { grila: [
        { loc: 'biblioteca', actori: [KE('bravo', 76, 80, 36, { a: 'fulger' })], decor: [['LINIȘTE', 38, 40, 8]], sunet: 'ZAP!', sunetPoz: [20, 70], text: 'Zap! Pe ușa bibliotecii scrie din nou „Liniște”.' },
        { loc: 'brutarie', actori: [E('👨‍🍳', 76, 92, 30, { a: 'sare' }), E('🔥', 38, 92, 16)], decor: [['FIERBINTE', 38, 52, 7]], text: 'Pe cuptor scrie „fierbinte”. Atenție, nu atingeți!' },
        { loc: 'piata', actori: [M('banu', 'fericit', 30, 92, 36)], decor: [['DESCHIS', 82, 50, 7]], text: 'Magazinul este din nou deschis.' },
      ] },
      { loc: 'cer', actori: [B('mirat', 70, 64, 36), ...V(28, 88, 42, '😟', { a: 'tremura' })], caseta: 'Între timp, sus, pe cer…',
        text: 'Bombănel îl găsește pe vârtej, ascuns după un nor.', baloane: [{ a: 0, t: 'Nu-ți fie frică. Și eu sunt un copil al cerului.', dx: 4 }] },
      { grila: [
        { loc: 'cer', actori: [...V(30, 90, 46, '🥺'), B('trist', 76, 62, 30)], baloane: [{ a: 0, t: 'Mă cheamă Încurcă-Lume. Voiam să pun cuvintele la loc.', dx: 8 }] },
        { loc: 'cer', actori: [...V(30, 90, 46, '😞'), B('trist', 76, 62, 30)], baloane: [{ a: 0, t: 'Dar nu știu care e locul lor…', dx: 4 }] },
      ] },
      { loc: 'cer', actori: [B('mirat', 76, 62, 34), ...V(28, 90, 46, '😔', { a: 'leagana' })], text: 'Apoi vârtejul se face mic, mic și pleacă.',
        baloane: [{ a: 0, t: 'De ce te învârți așa de tare?' }, { a: 1, t: 'Când mi-e rușine, mă învârt și mai repede.' }] },
      { loc: 'casa-noapte', actori: [KE('ganditor', 22, 92, 40), B('trist', 76, 54, 30), Z('mirat', 50, 52, 18, { a: 'pluteste' })], text: 'Seara, Bombănel le povestește prietenilor tot.',
        baloane: [{ a: 0, t: 'Încurcă-Lume nu face pozne. Încearcă să repare.' }, { a: 2, t: 'Atunci să aflăm ce îl doare.', dx: 16 }] },
    ],
  },
  {
    id: 'kf4-06', nr: 6, icon: '✉️', titlu: 'Scrisoarea încurcată',
    panouri: [
      { loc: 'casa', actori: [K('curios', 30, 94, 44), E('✉️', 64, 70, 12, { a: 'cade' })], sunet: 'FÂL!', sunetPoz: [82, 30], caseta: 'Duminică dimineața, la Kooli acasă…',
        text: 'Pe fereastră intră, plutind, o scrisoare.' },
      { grila: [
        { loc: 'casa', actori: [K('curios', 80, 94, 40)], decor: [['AERUV ĂS ȚĂVNÎ', 44, 80, 7]], baloane: [{ a: 0, t: 'Literele sunt amestecate. Abia se pot citi.', dx: -12 }] },
        { loc: 'casa', actori: [ANA(24, 92, 28, { a: 'intra-st' }), MATEI(56, 92, 28, { a: 'intra-st' })], baloane: [{ a: 1, t: 'Hai să le punem în ordine! E ca un joc.' }] },
      ] },
      { grila: [
        { loc: 'casa', actori: [ANA(80, 92, 28)], decor: [['AERUV', 44, 80, 10]], baloane: [{ a: 0, t: '„Aeruv”… este „vreau”!', dx: -10 }] },
        { loc: 'casa', actori: [MATEI(80, 92, 28), K('ganditor', 20, 94, 36)], decor: [['ĂS ȚĂVNÎ', 50, 80, 8]],
          baloane: [{ a: 0, t: 'Scrie „vreau să învăț”!', dx: -6 }, { a: 1, t: 'Restul e prea încurcat. Ce vrea să învețe?', fel: 'gand', dx: 6 }] },
      ] },
      { loc: 'piata', actori: [M('noti', 'trist', 26, 92, 40), E('🎼', 56, 50, 10, { a: 'pleaca-dr' }), E('🎼', 70, 40, 10, { a: 'pleaca-dr', intarziere: 0.3 })], sunet: 'VUUUȘ!', sunetPoz: [78, 70],
        caseta: 'În același timp, în piață…', text: 'O pală de vânt ia partiturile lui Noti chiar înainte de concert.', baloane: [{ a: 0, t: 'Notele mele! Zboară!', fel: 'striga' }] },
      { grila: [
        { loc: 'cer', actori: [KE('bravo', 40, 76, 36, { a: 'fulger' }), E('🎼', 66, 50, 10, { a: 'leagana' }), E('🎼', 82, 36, 10, { a: 'leagana' })], efect: 'viteza',
          text: 'Kooli Fulger zboară după ele, foaie cu foaie.' },
        { loc: 'piata', actori: [M('noti', 'fericit', 26, 92, 38), KE('trist', 72, 92, 38, { slab: true })], text: 'Le prinde pe toate. Dar puterea lui s-a terminat.',
          baloane: [{ a: 0, t: 'Mulțumesc! Concertul poate începe!' }] },
      ] },
      { loc: 'casa', actori: [ANA(22, 92, 26), K('trist', 50, 94, 40, { slab: true }), MATEI(78, 92, 26), E('✉️', 64, 64, 8)], text: 'Acasă, copiii vor să-i răspundă vârtejului.',
        baloane: [{ a: 0, t: 'Hai să-i scriem o scrisoare adevărată!' }] },
      { grila: [
        { loc: 'casa', actori: [ANA(80, 92, 28)], decor: [['Orașul Isteț, 12 mai', 40, 76, 6]], baloane: [{ a: 0, t: 'Sus, în dreapta, scriem locul și data.', dx: -10 }] },
        { loc: 'casa', actori: [MATEI(80, 92, 28)], baloane: [{ a: 0, t: 'Apoi formula de adresare: „Dragă Încurcă-Lume”.', dx: -14 }] },
        { loc: 'casa', actori: [ANA(80, 92, 28)], decor: [['✍️', 34, 56, 12]], baloane: [{ a: 0, t: 'La sfârșit, o formulă de încheiere și semnătura.', dx: -14 }] },
      ] },
      { loc: 'casa', actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 24],
        text: 'Kooli a aflat cum se scrie o scrisoare. Energia lui revine!' },
      { loc: 'casa', actori: [E('📜', 50, 88, 34)], caseta: 'Iată scrisoarea prietenilor.',
        text: '„Dragă Încurcă-Lume, vrem să fim prietenii tăi. Te așteptăm mâine la bibliotecă. Cu drag, Kooli, Zum, Bombănel, Ana și Matei.”' },
      { grila: [
        { loc: 'cer', actori: [B('fericit', 50, 66, 36, { a: 'zboara' }), E('✉️', 50, 82, 10, { a: 'zboara' })], text: 'Bombănel duce scrisoarea, plutind spre deal.' },
        { loc: 'munte', actori: [...V(50, 90, 48, '😟'), E('✉️', 72, 70, 10)], text: 'Vârtejul o primește, dar o privește îngrijorat.',
          baloane: [{ a: 0, t: 'Iar litere… Ce scrie oare aici?', fel: 'gand', dx: -14 }] },
      ] },
    ],
  },
  {
    id: 'kf4-07', nr: 7, icon: '🌪️', titlu: 'Secretul lui Încurcă-Lume',
    panouri: [
      { loc: 'biblioteca', actori: [ANA(20, 92, 24), M('bipo', 'curios', 50, 92, 40), MATEI(80, 92, 24)], caseta: 'A doua zi, la bibliotecă…',
        text: 'Toți îl așteaptă pe Încurcă-Lume. Va veni oare?', baloane: [{ a: 2, t: 'Poate n-a citit scrisoarea.' }] },
      { loc: 'biblioteca', actori: [...V(72, 92, 40, '😳', { a: 'intra-dr' })], sunet: 'VUUU…', sunetPoz: [26, 30],
        text: 'Ușa se deschide încet. Intră un vârtej mic și timid.', baloane: [{ a: 0, t: 'Bună… Am primit o scrisoare.' }] },
      { loc: 'biblioteca', actori: [KE('fericit', 22, 92, 42), ...V(74, 92, 42, '😳', { a: 'tremura' })],
        baloane: [{ a: 0, t: 'Bine ai venit! Ți-a plăcut ce am scris?' }, { a: 1, t: 'Eu… nu știu ce ați scris.' }] },
      { loc: 'biblioteca', actori: [...V(50, 90, 54, '😢')], zoom: true, text: 'Vârtejul spune, în sfârșit, marele lui secret.',
        baloane: [{ a: 0, t: 'Nu știu să citesc. Și mi-e tare rușine.' }] },
      { grila: [
        { loc: 'mare', actori: [...V(46, 66, 30, '🙂', { a: 'pluteste' })], caseta: 'Demult…', text: 'Încurcă-Lume s-a născut deasupra mării.' },
        { loc: 'munte', actori: [...V(60, 70, 30, '🙂', { a: 'zboara' })], text: 'A zburat mereu, din loc în loc. N-a stat niciodată într-o școală.' },
        { loc: 'oras', actori: [ANA(30, 92, 26), MATEI(48, 92, 26), ...V(82, 60, 28, '🥺', { a: 'pluteste' })], decor: [['📖', 39, 80, 8]],
          text: 'Vedea copii care citeau și râdeau. Și își dorea și el.' },
      ] },
      { loc: 'biblioteca', actori: [...V(50, 90, 46, '😔'), E('A', 24, 40, 8, { a: 'leagana' }), E('B', 76, 36, 8, { a: 'leagana' }), E('C', 30, 64, 8, { a: 'leagana' })],
        text: 'De aceea a luat literele din cărți.', baloane: [{ a: 0, t: 'Am crezut că, dacă am toate literele, o să știu să citesc.' }] },
      { grila: [
        { loc: 'biblioteca', actori: [...V(50, 90, 48, '😣', { a: 'tremura' }), E('📚', 24, 50, 10, { a: 'rotire' }), E('📗', 78, 42, 10, { a: 'rotire' })], zguduie: true, sunet: 'VUUUM!', sunetPoz: [76, 76],
          text: 'Rușinat, vârtejul se învârte tot mai repede.' },
        { loc: 'biblioteca', actori: [M('bipo', 'trist', 40, 92, 40), E('📘', 74, 40, 10, { a: 'rotire' })], baloane: [{ a: 0, t: 'Cărțile mele!', fel: 'striga' }] },
      ] },
      { loc: 'biblioteca', actori: [Z('mirat', 34, 62, 18, { a: 'pluteste' }), ...V(70, 90, 46, '😣', { a: 'tremura' })], text: 'Zum se așază lângă el, liniștită.',
        baloane: [{ a: 0, t: 'Respiră adânc, ca mine. Unu… doi… trei…' }] },
      { grila: [
        { loc: 'biblioteca', actori: [...V(50, 90, 46, '😌', { a: 'leagana' }), E('📚', 24, 86, 10, { a: 'cade' }), E('📗', 78, 86, 10, { a: 'cade' })], sunet: 'PUF!', sunetPoz: [80, 30],
          text: 'Vârtejul se învârte tot mai încet. Cărțile aterizează ușor.' },
        { loc: 'biblioteca', actori: [U('fericit', 24, 92, 36), ...V(74, 92, 40, '😮')],
          baloane: [{ a: 0, t: 'Și eu am luat culori, pentru că îmi doream.' }, { a: 1, t: 'Și v-ați împăcat?', dx: 4 }] },
      ] },
      { grila: [
        { loc: 'biblioteca', actori: [ANA(20, 92, 28), MATEI(80, 92, 28)],
          baloane: [{ a: 0, t: 'Nimeni nu se naște știind să citească.' }, { a: 1, t: 'Noi am învățat literă cu literă.' }] },
        { loc: 'biblioteca', actori: [KE('fericit', 22, 92, 40), ...V(74, 92, 42, '🙂')],
          baloane: [{ a: 0, t: 'Vrei să te învățăm și pe tine?' }, { a: 1, t: 'Da! Dar… dacă nu reușesc?' }] },
      ] },
      { loc: 'biblioteca', actori: [KE('salut', 30, 92, 44), ...V(70, 92, 44, '😊')], efect: 'inimi', centru: [50, 40],
        text: 'Kooli zâmbește: „Atunci încercăm din nou. Împreună.”' },
    ],
  },
  {
    id: 'kf4-08', nr: 8, icon: '🏫', titlu: 'Școala de pe deal',
    panouri: [
      { loc: 'munte', actori: [ANA(18, 92, 24), KE('fericit', 38, 92, 38), MATEI(56, 92, 24), ...V(80, 92, 46, '😅')], caseta: 'Pe deal începe o școală cu totul specială.',
        text: 'Elevul cel nou are o singură problemă: nu încape în clasă.', baloane: [{ a: 3, t: 'Promit să mă învârt încet!' }] },
      { grila: [
        { loc: 'munte', actori: [ANA(80, 92, 28)], decor: [['A E I O U', 38, 40, 8]], baloane: [{ a: 0, t: 'Acestea sunt vocale. Le poți cânta: aaa, ooo!', dx: -14 }] },
        { loc: 'munte', actori: [MATEI(80, 92, 28)], decor: [['B C D F', 38, 40, 8]], baloane: [{ a: 0, t: 'Consoanele au nevoie de o vocală ca să sune.', dx: -14 }] },
        { loc: 'munte', actori: [...V(50, 90, 48, '🤩', { a: 'sare' })], decor: [['B + A = BA', 20, 70, 8]], baloane: [{ a: 0, t: 'B și A… BA! Am citit o silabă!', fel: 'striga' }] },
      ] },
      { loc: 'munte', actori: [KE('fericit', 24, 92, 42), ...V(72, 92, 46, '🙂', { a: 'leagana' })], sunet: 'CLAP! CLAP!', sunetPoz: [50, 20],
        text: 'Apoi bat din palme pe silabe: vâr-tej, pri-e-ten.', baloane: [{ a: 0, t: 'Câte bătăi, atâtea silabe!' }] },
      { grila: [
        { loc: 'munte', actori: [...V(70, 90, 46, '😣', { a: 'tremura' })], decor: [['S  Ș', 24, 50, 14]], baloane: [{ a: 0, t: 'S și Ș sunt la fel! Ba nu! Nu mai pot!', fel: 'striga', dx: -6 }] },
        { loc: 'munte', actori: [ANA(80, 92, 28)], decor: [['Ș', 34, 56, 18]], baloane: [{ a: 0, t: 'Ș are o codiță dedesubt, ca un mic cârlig.', dx: -12 }] },
      ] },
      { loc: 'munte', actori: [...V(24, 92, 46, '😔'), B('trist', 74, 62, 32)], text: 'Încurcă-Lume oftează. Bombănel se apropie de el.',
        baloane: [{ a: 0, t: 'Voi învățați repede. Eu sunt doar un vârtej.', dx: 6 }, { a: 2, t: 'Și tu știi lucruri pe care noi nu le știm!' }] },
      { grila: [
        { loc: 'munte', actori: [...V(70, 92, 46, '😊')], decor: [['☀️', 22, 40, 16]], baloane: [{ a: 0, t: 'Soarele încălzește pământul, iar aerul cald urcă.', dx: -12 }] },
        { loc: 'munte', actori: [...V(70, 92, 46, '😊', { a: 'leagana' })], efect: 'viteza', baloane: [{ a: 0, t: 'Aerul rece vine repede să-i ia locul.', dx: -12 }] },
        { loc: 'munte', actori: [...V(50, 92, 48, '🤩', { a: 'sare' })], baloane: [{ a: 0, t: 'Așa se naște vântul: aer care se mișcă!' }] },
      ] },
      { loc: 'munte', actori: [KE('bravo', 40, 94, 52, { a: 'creste' }), ...V(80, 92, 38, '😊')], efect: 'scantei lumina', centru: [40, 40], sunet: 'ZING!', sunetPoz: [80, 18],
        text: 'Kooli a aflat cum se naște vântul. Puterea lui crește!', baloane: [{ a: 0, t: 'Vezi? Toți avem ceva de învățat și ceva de dăruit.', dx: -6 }] },
      { grila: [
        { loc: 'munte', actori: [...V(50, 92, 46, '🤓'), E('📖', 74, 80, 12)], caseta: 'Zi după zi…', text: 'Încurcă-Lume exersează în fiecare zi, cu răbdare.' },
        { loc: 'munte', actori: [E('🪨', 50, 94, 24)], decor: [['PRIETEN', 50, 54, 9]], caseta: 'O săptămână mai târziu…', text: 'Pe o piatră mare, copiii au scris un cuvânt.' },
      ] },
      { loc: 'munte', actori: [...V(50, 90, 54, '🤩', { a: 'sare' })], zoom: true, efect: 'inimi', centru: [50, 40], text: 'Este primul cuvânt citit de Încurcă-Lume.',
        baloane: [{ a: 0, t: 'Pri… e… ten… PRIETEN! Am citit un cuvânt întreg!', fel: 'striga' }] },
      { loc: 'munte', actori: [ANA(18, 90, 24, { a: 'sare' }), KE('fericit', 38, 92, 40), MATEI(58, 90, 24, { a: 'sare' }), ...V(82, 92, 40, '😊', { a: 'leagana' })], efect: 'scantei', centru: [50, 40], sunet: 'URAA!', sunetPoz: [50, 20],
        text: 'Toți aplaudă. Pe deal, vântul cântă de bucurie.' },
    ],
  },
  {
    id: 'kf4-09', nr: 9, icon: '📚', titlu: 'Înapoi în cărți',
    panouri: [
      { loc: 'munte', actori: [...V(70, 92, 44, '🙂'), E('🔤', 30, 92, 14), E('🔠', 44, 92, 12), E('🔡', 20, 80, 10)], decor: [['A', 36, 72, 6], ['M', 50, 76, 6], ['Ț', 26, 66, 6]],
        caseta: 'În ascunzătoarea de pe deal…', text: 'Încurcă-Lume le arată prietenilor toate literele adunate.',
        baloane: [{ a: 0, t: 'Le-am păstrat cu grijă, să nu se piardă.' }] },
      { grila: [
        { loc: 'biblioteca', actori: [M('bipo', 'ganditor', 30, 92, 40)], baloane: [{ a: 0, t: 'Avem opt rafturi, cu câte zece cărți pe fiecare.', dx: 16 }] },
        { loc: 'biblioteca', actori: [MATEI(80, 92, 28)], decor: [['8 × 10 = 80', 34, 70, 9]], baloane: [{ a: 0, t: 'Opt ori zece fac optzeci. Optzeci de cărți de umplut!', dx: -14 }] },
      ] },
      { loc: 'cer', actori: [KE('bravo', 50, 70, 40, { a: 'fulger' }), E('🔤', 74, 56, 10, { a: 'fulger' })], efect: 'viteza', sunet: 'ZUUM!', sunetPoz: [20, 24],
        text: 'Kooli Fulger duce literele la bibliotecă, zbor după zbor.' },
      { grila: [
        { loc: 'cer', actori: [KE('trist', 30, 86, 38, { slab: true }), Z('trist', 72, 60, 18)], text: 'Dar sunt prea multe. Puterea lui obosește iar.',
          baloane: [{ a: 0, t: 'Zum… nu mai pot zbura.' }] },
        { loc: 'cer', actori: [...V(50, 90, 48, '😎', { a: 'pluteste' })], baloane: [{ a: 0, t: 'Lasă-mă pe mine! Eu pot duce o mie deodată!' }] },
      ] },
      { loc: 'oras', actori: [...V(30, 80, 46, '😊', { a: 'leagana' }), E('🔤', 56, 46, 10, { a: 'pleaca-dr' }), E('🔠', 66, 36, 10, { a: 'pleaca-dr', intarziere: 0.3 }), E('🔡', 76, 52, 10, { a: 'pleaca-dr', intarziere: 0.6 })], sunet: 'FÂȘȘȘ…', sunetPoz: [80, 24],
        text: 'Încet și cu grijă, vârtejul suflă literele spre bibliotecă.' },
      { grila: [
        { loc: 'biblioteca', actori: [M('bipo', 'curios', 80, 92, 38)], decor: [['SARE ISTEAȚĂ VULPEA', 40, 50, 6]], text: 'În cartea de povești, o propoziție are cuvintele amestecate.' },
        { loc: 'biblioteca', actori: [ANA(80, 92, 28)], decor: [['VULPEA', 34, 70, 9]], baloane: [{ a: 0, t: '„Vulpea” este substantiv: numele unei ființe.', dx: -14 }] },
        { loc: 'biblioteca', actori: [MATEI(80, 92, 28)], decor: [['SARE   ISTEAȚĂ', 34, 70, 7]], baloane: [{ a: 0, t: '„Sare” e verb, arată ce face. „Isteață” e adjectiv, arată cum este.', dx: -14 }] },
      ] },
      { loc: 'biblioteca', actori: [KE('bravo', 50, 94, 50, { a: 'creste' })], decor: [['VULPEA ISTEAȚĂ SARE.', 50, 22, 6]], efect: 'scantei lumina', centru: [50, 46], sunet: 'ZING!', sunetPoz: [84, 40],
        text: 'Kooli învață părțile de vorbire. Energia lui revine!', baloane: [{ a: 0, t: '„Vulpea isteață sare.” Acum propoziția are sens!', dx: -22 }] },
      { grila: [
        { loc: 'brutarie', actori: [E('👨‍🍳', 76, 92, 30, { a: 'sare' })], decor: [['BRUTĂRIE', 38, 40, 9]], text: 'Peste tot în oraș, literele se întorc la locul lor.' },
        { loc: 'oras', actori: [E('👵', 50, 92, 30), E('✉️', 66, 70, 10)], baloane: [{ a: 0, t: 'În sfârșit, pot citi scrisoarea nepotului meu!' }] },
        { loc: 'scoala', actori: [M('cifo', 'fericit', 82, 92, 36)], decor: [['Câte mere are Ana?', 40, 70, 6]], baloane: [{ a: 0, t: 'Problema are iar întrebare. S-o rezolvăm!' }] },
      ] },
      { loc: 'piata', actori: [ANA(18, 92, 24), ...V(52, 92, 44, '🥰'), MATEI(84, 92, 24)], efect: 'inimi', centru: [52, 36], text: 'Seara, tot orașul îi mulțumește vârtejului.',
        baloane: [{ a: 1, t: 'Nu mai vreau să încurc lumea. Vreau s-o ajut.', dx: -10 }, { a: 3, t: 'Atunci te vom numi Descurcă-Lume!' }] },
      { loc: 'cer-noapte', actori: [Z('mirat', 40, 74, 20, { a: 'pluteste' })], decor: [['✨', 76, 30, 8]], text: 'Doar Zum privește cerul, îngândurată.',
        baloane: [{ a: 0, t: 'Steaua aceea… clipește exact ca acasă.', fel: 'gand' }] },
    ],
  },
  {
    id: 'kf4-10', nr: 10, icon: '✨', titlu: 'Mesajul de pe cer', final: 'va-urma',
    panouri: [
      { loc: 'piata', actori: [M('bipo', 'salut', 50, 92, 40), ANA(20, 92, 24), MATEI(80, 92, 24)], decor: [['📚', 34, 90, 8], ['🎈', 66, 40, 8]], caseta: 'Sâmbătă, în piața orașului…',
        text: 'Este Sărbătoarea Cărții. Toată lumea citește!', baloane: [{ a: 0, t: 'Bine ați venit! Azi, fiecare citește ce îi place.' }] },
      { grila: [
        { loc: 'piata', actori: [M('cifo', 'fericit', 34, 92, 40), E('📕', 64, 80, 12)], baloane: [{ a: 0, t: 'Eu citesc despre numere uriașe!' }] },
        { loc: 'piata', actori: [U('fericit', 30, 92, 36), B('fericit', 74, 54, 28)], baloane: [{ a: 0, t: 'Eu, o carte despre culori, firește!' }, { a: 1, t: 'Iar eu, despre nori!' }] },
      ] },
      { loc: 'piata', actori: [...V(50, 92, 46, '😊'), E('📜', 74, 80, 12)], caseta: 'Și acum, un invitat special…',
        text: 'Descurcă-Lume a scris prima lui poezie.', baloane: [{ a: 0, t: 'Sunt cam emoționat… dar vreau să încerc.' }] },
      { grila: [
        { loc: 'piata', actori: [...V(50, 92, 48, '😊', { a: 'leagana' })], baloane: [{ a: 0, t: 'Am fost un vârtej încurcat, prin lume am tot alergat.' }] },
        { loc: 'piata', actori: [...V(50, 92, 48, '🥰', { a: 'leagana' })], efect: 'inimi', centru: [50, 40], baloane: [{ a: 0, t: 'Acum am prieteni și carte, și visele zboară departe!' }] },
      ] },
      { loc: 'piata', actori: [ANA(20, 90, 24, { a: 'sare' }), KE('fericit', 76, 92, 42)], efect: 'scantei', centru: [76, 40], text: 'Toată piața aplaudă poezia.',
        baloane: [{ a: 0, t: '„Încurcat” rimează cu „alergat”, iar „carte” cu „departe”!' }, { a: 1, t: 'Rima face versurile să sune ca un cântec.' }] },
      { loc: 'cer-noapte', actori: [], efect: 'scantei', centru: [50, 40], sunet: 'ZZZT!', sunetPoz: [80, 76], caseta: 'Seara, după sărbătoare…',
        text: 'Deodată, scântei mici încep să se adune pe cer.' },
      { loc: 'cer-noapte', actori: [], efect: 'lumina scantei', centru: [50, 34], decor: [['✨', 22, 40, 6], ['✨', 32, 38, 6], ['✨', 42, 40, 6], ['✨', 52, 38, 6], ['✨', 62, 40, 6], ['✨', 72, 38, 6], ['✨', 30, 54, 6], ['✨', 40, 52, 6], ['✨', 50, 54, 6], ['✨', 60, 52, 6], ['✨', 70, 54, 6]], caseta: 'Din scântei se formează litere de lumină.',
        text: '„Zum, vino acasă! Marea Scânteie se stinge.”' },
      { loc: 'oras-noapte', actori: [ANA(24, 92, 26), Z('mirat', 72, 62, 24, { a: 'tremura' })],
        baloane: [{ a: 0, t: 'Putem citi mesajul! Toate literele sunt la locul lor.' }, { a: 1, t: 'Este de la familia mea!', fel: 'striga' }] },
      { grila: [
        { loc: 'oras-noapte', actori: [Z('trist', 50, 70, 24)], baloane: [{ a: 0, t: 'Marea Scânteie luminează cetatea scânteilor, deasupra norilor.' }] },
        { loc: 'oras-noapte', actori: [KE('ganditor', 26, 92, 42), Z('trist', 72, 64, 18)], baloane: [{ a: 0, t: 'Nu te lăsăm singură, Zum. Venim să te ajutăm.' }] },
      ] },
      { grila: [
        { loc: 'cer-noapte', actori: [B('fericit', 50, 70, 40, { a: 'pluteste' })], baloane: [{ a: 0, t: 'Știu drumul până la nori!' }] },
        { loc: 'cer-noapte', actori: [...V(50, 90, 48, '😎', { a: 'leagana' })], baloane: [{ a: 0, t: 'Iar eu vă ridic deasupra furtunii!' }] },
        { loc: 'oras-noapte', actori: [ANA(30, 92, 28), MATEI(70, 92, 28)], baloane: [{ a: 0, t: 'Noi avem grijă de oraș până vă întoarceți!' }] },
      ] },
      { loc: 'nori', actori: [KE('bravo', 44, 62, 40, { a: 'zboara' }), Z('fericit', 64, 40, 18, { a: 'zboara' })], efect: 'viteza scantei', centru: [54, 40],
        text: 'A doua zi, în zori, Kooli și Zum pornesc spre Orașul din nori. Va urma…' },
    ],
  },
]);
