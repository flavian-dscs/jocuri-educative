// ⚡ Kooli Fulger · Volumul 2 (clasa I): „Hoțul de culori”.
// Orașul Isteț a rămas gri. Kooli, Zum și Bombănel pornesc pe urmele umbrei cu pensula și aduc înapoi, pe rând,
// roșul, galbenul, albastrul, apoi verdele, portocaliul și movul (din amestecuri). Umbra se numește Umbrel: trăia
// singur într-o peșteră fără lumină și voia și el culori. La final, ceasul cel mare al orașului se oprește.
// Ce se învață la clasa I: numărarea, primele cuvinte citite, adunarea, amestecul culorilor, părțile plantei,
// lumina și umbra, culorile curcubeului, ora fixă. Jos: 1–2 propoziții scurte; primele baloane și onomatopee.
// În panourile „gri”, decorul (loc + decor) se face gri, iar actorii își păstrează culorile: așa se văd culorile întoarse.
const K = (e, x, y, m, rest = {}) => ({ p: 'kooli', e, x, y, m, ...rest });
const KE = (e, x, y, m, rest = {}) => K(e, x, y, m, { erou: true, ...rest });
const Z = (e, x, y, m, rest = {}) => ({ p: 'zum', e, x, y, m, ...rest });
const B = (e, x, y, m, rest = {}) => ({ p: 'bombanel', e, x, y, m, ...rest });
const U = (e, x, y, m, rest = {}) => ({ p: 'umbrel', e, x, y, m, ...rest });
const M = (p, e, x, y, m, rest = {}) => ({ p, e, x, y, m, ...rest });
const E = (em, x, y, m, rest = {}) => ({ em, x, y, m, ...rest });
const ANA = (x, y = 90, m = 26, rest = {}) => E('👧', x, y, m, rest);
const MATEI = (x, y = 90, m = 26, rest = {}) => E('🧒', x, y, m, rest);
// un borcănel cu vopsea: borcanul și, deasupra lui, picătura de culoare
const BORCAN = (cul, x, y = 92, m = 12, rest = {}) => [E('🫙', x, y, m, rest), E(cul, x, y - m * 0.45, m * 0.4, rest)];

export default [
  {
    id: 'kf2-01', nr: 1, icon: '🔴', titlu: 'Urma roșie',
    panouri: [
      { loc: 'oras-gri', actori: [KE('curios', 50, 66, 40, { a: 'zboara' })], efect: 'viteza', sunet: 'ZUUM!', text: 'Kooli Fulger zboară deasupra orașului gri. Unde a fugit umbra?' },
      { loc: 'oras-gri', actori: [KE('curios', 26, 70, 36, { a: 'zboara' }), U('siret', 80, 92, 30, { a: 'pleaca-dr' }), E('🖌️', 72, 66, 9, { a: 'pleaca-dr' })], baloane: [{ a: 0, t: 'Stai! Unde fugi?' }], text: 'Iat-o! Umbra cu pensula fuge printre case și dispare.' },
      { loc: 'oras-gri', actori: [KE('trist', 30, 92, 44), Z('mirat', 52, 52, 12, { a: 'pluteste' }), B('mirat', 76, 40, 26, { a: 'intra-dr' })], baloane: [{ a: 2, t: 'Vin și eu să ajut!' }], text: 'Kooli a pierdut-o. Dar sosesc Zum și Bombănel.' },
      { loc: 'oras-gri', actori: [ANA(36), MATEI(58), E('🎒', 47, 92, 9)], text: 'Vin și Ana și Matei. Acum sunt elevi în clasa întâi!' },
      { loc: 'oras-gri', actori: [MATEI(24, 90, 28), E('🔴', 52, 92, 4), E('🔴', 64, 90, 4), E('🔴', 76, 92, 4)], baloane: [{ a: 0, t: 'Uitați! Urme roșii!' }], text: 'Matei vede pe jos niște picături roșii.' },
      { loc: 'oras-gri', actori: [ANA(12, 90, 24), ...Array.from({ length: 10 }, (_, i) => E('🔴', 26 + i * 7, i % 2 ? 90 : 93, 4, { a: 'apare', intarziere: i * 0.25 }))], text: 'Hai să le numărăm: unu, doi, trei… zece picături!' },
      { loc: 'gradina', efect: 'gri', actori: [KE('curios', 26, 92, 42), ...BORCAN('🔴', 64, 92, 16)], text: 'Urmele duc într-o grădină. Sub un copac stă un borcănel.' },
      { loc: 'gradina', efect: 'gri lumina scantei', centru: [66, 80], actori: [KE('bravo', 32, 92, 44), ...BORCAN('🔴', 66, 92, 16, { a: 'sare' })], sunet: 'ZZAP!', text: 'Kooli atinge borcănelul cu lumina fulgerului.' },
      { loc: 'oras-gri', actori: [E('🍎', 14, 70, 12, { a: 'sare' }), E('🌹', 34, 90, 14), E('🚒', 60, 92, 18), E('🍓', 86, 74, 10, { a: 'sare' })], efect: 'scantei', centru: [50, 50], text: 'Roșul se întoarce! Merele, trandafirii și mașina de pompieri sunt iar roșii.' },
      { loc: 'oras-gri', actori: [ANA(34, 90, 26, { a: 'sare' }), E('🎈', 52, 54, 12, { a: 'pluteste' }), MATEI(72, 90, 26)], baloane: [{ a: 0, t: 'Balonul meu e iar roșu!' }], text: 'Copiii se bucură. Dar mai sunt multe culori de găsit.' },
      { loc: 'oras-gri', actori: [KE('ganditor', 26, 92, 42), U('siret', 84, 92, 22, { a: 'apare' })], decor: [['🏠', 84, 80, 22]], baloane: [{ a: 0, t: 'Cine ești tu, umbră?', fel: 'gand' }], text: 'De după o casă, doi ochi galbeni se uită la ei.' },
    ],
  },
  {
    id: 'kf2-02', nr: 2, icon: '🟡', titlu: 'Cuvântul de pe zid',
    panouri: [
      { loc: 'oras-gri', actori: [KE('trist', 50, 94, 46, { slab: true })], decor: [['🌙', 84, 22, 10]], text: 'Kooli a căutat toată noaptea. Acum puterea lui este obosită.' },
      { loc: 'oras-gri', actori: [KE('trist', 36, 94, 44, { slab: true }), Z('fericit', 64, 54, 14, { a: 'pluteste' })], baloane: [{ a: 1, t: 'Află ceva nou!' }], text: 'Zum îi amintește: „Te încarci când afli ceva nou.”' },
      { loc: 'scoala', efect: 'gri', actori: [ANA(24, 92, 26), K('curios', 50, 94, 40, { slab: true }), MATEI(76, 92, 26)], text: 'Ana și Matei îl iau cu ei la școală. Azi citesc primele cuvinte.' },
      { loc: 'oras-gri', faraDecor: true, decor: [['🧱', 31, 88, 18], ['🧱', 41, 88, 18], ['🧱', 51, 88, 18], ['🧱', 61, 88, 18], ['🧱', 71, 88, 18], ['🧱', 81, 88, 18], ['🧱', 91, 88, 18], ['🧱', 31, 70, 18], ['🧱', 41, 70, 18], ['🧱', 51, 70, 18], ['🧱', 61, 70, 18], ['🧱', 71, 70, 18], ['🧱', 81, 70, 18], ['🧱', 91, 70, 18]], actori: [E('🖌️', 16, 90, 12), E('S', 36, 82, 16), E('O', 48, 82, 16), E('A', 60, 82, 16), E('R', 72, 82, 16), E('E', 84, 82, 16)], text: 'Pe drumul spre casă, pe un zid gri, apar niște litere.' },
      { loc: 'oras-gri', faraDecor: true, decor: [['🧱', 31, 88, 18], ['🧱', 41, 88, 18], ['🧱', 51, 88, 18], ['🧱', 61, 88, 18], ['🧱', 71, 88, 18], ['🧱', 81, 88, 18], ['🧱', 91, 88, 18], ['🧱', 31, 70, 18], ['🧱', 41, 70, 18], ['🧱', 51, 70, 18], ['🧱', 61, 70, 18], ['🧱', 71, 70, 18], ['🧱', 81, 70, 18], ['🧱', 91, 70, 18]], actori: [K('ganditor', 14, 94, 40, { slab: true }), E('S', 36, 82, 16), E('O', 48, 82, 16), E('A', 60, 82, 16), E('R', 72, 82, 16), E('E', 84, 82, 16)], baloane: [{ a: 0, t: 'Ce scrie aici?', fel: 'gand', dx: 6 }], text: 'Kooli nu știe încă să citească acest cuvânt.' },
      { loc: 'oras-gri', faraDecor: true, decor: [['🧱', 31, 88, 18], ['🧱', 41, 88, 18], ['🧱', 51, 88, 18], ['🧱', 61, 88, 18], ['🧱', 71, 88, 18], ['🧱', 81, 88, 18], ['🧱', 91, 88, 18], ['🧱', 31, 70, 18], ['🧱', 41, 70, 18], ['🧱', 51, 70, 18], ['🧱', 61, 70, 18], ['🧱', 71, 70, 18], ['🧱', 81, 70, 18], ['🧱', 91, 70, 18]], actori: [ANA(14, 92, 28), E('S', 36, 82, 16, { a: 'sare' }), E('O', 48, 82, 16, { a: 'sare', intarziere: 0.5 }), E('A', 60, 82, 16, { a: 'sare', intarziere: 1 }), E('R', 72, 82, 16, { a: 'sare', intarziere: 1.5 }), E('E', 84, 82, 16, { a: 'sare', intarziere: 2 })], text: 'Ana citește rar: S-O-A-R-E. Soare!' },
      { loc: 'oras-gri', actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', text: 'Kooli a învățat un cuvânt nou. Puterea lui revine!' },
      { loc: 'oras-gri', actori: [KE('fericit', 40, 92, 48), Z('mirat', 66, 50, 12, { a: 'pluteste' })], decor: [['💡', 40, 28, 12]], baloane: [{ a: 0, t: 'Știu unde mergem!', dx: 8 }], text: 'Lui Kooli îi vine un gând-fulger.' },
      { loc: 'gradina', efect: 'gri viteza', actori: [KE('fericit', 50, 64, 38, { a: 'fulger' })], decor: [['🌻', 20, 90, 20], ['🌻', 34, 92, 18], ['🌻', 66, 92, 18], ['🌻', 80, 90, 20]], text: 'El zboară în grădina cu floarea-soarelui. Acolo e cel mai mult soare.' },
      { loc: 'gradina', efect: 'gri lumina scantei', centru: [64, 80], actori: [KE('bravo', 30, 92, 44), ...BORCAN('🟡', 64, 92, 14, { a: 'sare' })], decor: [['🌻', 50, 92, 20], ['🌻', 78, 92, 22]], sunet: 'ZZAP!', text: 'Printre flori stă un borcănel cu vopsea galbenă. Zap!' },
      { loc: 'gradina', efect: 'gri', actori: [E('🌻', 16, 90, 22, { a: 'leagana' }), E('🍋', 36, 70, 10, { a: 'sare' }), E('🐤', 54, 92, 12, { a: 'sare' }), E('🍌', 72, 72, 10, { a: 'sare' }), E('🌻', 88, 90, 22, { a: 'leagana' })], efect: 'gri scantei', centru: [50, 50], text: 'Galbenul se întoarce! Florile, lămâile și puișorii sunt iar galbeni.' },
      { loc: 'gradina', efect: 'gri', actori: [KE('curios', 26, 92, 42), U('siret', 84, 92, 28, { a: 'pleaca-dr' })], baloane: [{ a: 0, t: 'Stai! Vrem doar să vorbim!' }], text: 'Umbra îi privea din spatele florilor. Acum fuge spre mare.' },
    ],
  },
  {
    id: 'kf2-03', nr: 3, icon: '🔵', titlu: 'Albastrul de pe fundul mării',
    panouri: [
      { loc: 'mare', efect: 'gri', actori: [KE('curios', 30, 66, 38, { a: 'zboara' }), Z('mirat', 52, 46, 14, { a: 'pluteste' }), B('fericit', 76, 40, 24, { a: 'pluteste' })], text: 'Kooli, Zum și Bombănel ajung la mare. Și marea este gri.' },
      { loc: 'mare', efect: 'gri', actori: [...BORCAN('🔵', 56, 98, 14, { a: 'leagana' })], decor: [['🐚', 40, 96, 5]], zoom: true, text: 'Pe fundul apei strălucește ceva. Este borcănelul albastru!' },
      { loc: 'mare', efect: 'gri', actori: [KE('trist', 44, 68, 42, { a: 'pluteste' })], baloane: [{ a: 0, t: 'Eu nu pot intra în apă.' }], text: 'Dar Kooli este o flăcăruie. Apa l-ar stinge!' },
      { loc: 'mare', efect: 'gri', actori: [B('trist', 50, 50, 34, { a: 'pluteste' })], baloane: [{ a: 0, t: 'Norii nu știu să înoate.' }], text: 'Nici Bombănel nu poate ajunge acolo.' },
      { loc: 'mare', efect: 'gri', actori: [E('🐬', 58, 80, 20, { a: 'sare' })], sunet: 'SPLAȘ!', text: 'Deodată, din apă sare un delfin vesel.' },
      { loc: 'mare', efect: 'gri', actori: [KE('curios', 26, 66, 38), E('🐬', 66, 84, 20, { a: 'leagana' })], baloane: [{ a: 0, t: 'Tu ești un pește?' }], text: 'Kooli este curios.' },
      { loc: 'mare', efect: 'gri', actori: [E('🐬', 50, 82, 30, { a: 'leagana' })], decor: [['💨', 50, 46, 10]], zoom: true, text: 'Delfinul râde: „Nu sunt pește! Eu respir aer, ca voi.”' },
      { loc: 'mare', efect: 'gri scantei lumina', centru: [50, 40], actori: [KE('bravo', 50, 80, 48, { a: 'creste' })], sunet: 'ZING!', text: 'Kooli a aflat ceva nou despre delfini. Puterea lui crește!' },
      { loc: 'mare', efect: 'gri', actori: [E('🐬', 50, 84, 20, { a: 'sare' }), ...BORCAN('🔵', 62, 70, 9)], sunet: 'BLUP!', text: 'Delfinul se scufundă și aduce borcănelul albastru.' },
      { loc: 'mare', efect: 'gri lumina scantei', centru: [64, 64], actori: [KE('bravo', 30, 76, 42), ...BORCAN('🔵', 64, 74, 12, { a: 'sare' })], sunet: 'ZZAP!', text: 'Kooli îl atinge cu lumina fulgerului.' },
      { loc: 'mare', faraDecor: true, actori: [E('🐳', 24, 86, 18, { a: 'leagana' }), E('💙', 50, 40, 10, { a: 'pluteste' }), E('🫐', 72, 54, 10, { a: 'sare' }), E('🐬', 82, 90, 16, { a: 'sare' })], efect: 'scantei', centru: [50, 50], text: 'Albastrul se întoarce! Cerul, marea și afinele sunt iar albastre.' },
      { loc: 'mare', faraDecor: true, actori: [KE('salut', 28, 70, 40), E('🐬', 60, 88, 18, { a: 'sare' }), U('siret', 88, 72, 14, { a: 'pleaca-dr', intarziere: 1.5 })], baloane: [{ a: 0, t: 'Mulțumim, prietene delfin!' }], text: 'Departe, pe țărm, umbra fuge înapoi spre oraș.' },
    ],
  },
  {
    id: 'kf2-04', nr: 4, icon: '🟢', titlu: 'Verdele din două culori',
    panouri: [
      { loc: 'parc', efect: 'gri', actori: [ANA(36, 90, 26), MATEI(58, 90, 26)], text: 'În parc, iarba și copacii sunt tot gri. Copiii nu mai au chef de joacă.' },
      { loc: 'parc', efect: 'gri', actori: [KE('ganditor', 40, 92, 46), Z('mirat', 64, 50, 12, { a: 'pluteste' })], text: 'Kooli caută peste tot un borcănel verde. Nu este nicăieri!' },
      { loc: 'parc', efect: 'gri', actori: [Z('mirat', 30, 74, 16, { a: 'sare' }), E('📜', 16, 92, 12)], text: 'Sub un copac, Zum găsește un bilet de la umbră.' },
      { loc: 'parc', efect: 'gri', actori: [ANA(36, 92, 30), E('📜', 56, 74, 16)], zoom: 1, text: 'Ana citește biletul: „Și eu caut verdele.”' },
      { loc: 'casa', efect: 'gri', actori: [ANA(18, 92, 26), MATEI(34, 92, 26), M('penso', 'salut', 66, 92, 40)], text: 'Copiii merg la pictorul Penso. El știe multe despre culori.' },
      { loc: 'casa', efect: 'gri', actori: [M('penso', 'fericit', 70, 92, 40), E('🟡', 30, 60, 10), E('🔵', 46, 60, 10)], baloane: [{ a: 0, t: 'Amestecați galben cu albastru!' }], text: 'Penso spune: „Verdele nu stă într-un singur borcan.”' },
      { loc: 'casa', efect: 'gri', actori: [ANA(26, 92, 26), E('🎨', 56, 88, 20), E('🖌️', 64, 64, 10, { a: 'leagana' })], sunet: 'FLIȘ!', text: 'Ana pune galben, apoi albastru. Amestecă încet cu pensula.' },
      { loc: 'casa', efect: 'gri scantei', centru: [50, 50], actori: [E('🟢', 50, 66, 22, { a: 'creste' }), ANA(22, 92, 24, { a: 'sare' }), MATEI(78, 92, 24, { a: 'sare' })], sunet: 'UAU!', text: 'Ce minune! A ieșit verde!' },
      { loc: 'casa', efect: 'gri scantei lumina', centru: [50, 40], actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], sunet: 'ZING!', text: 'Kooli a aflat ceva nou: din două culori se face una nouă!' },
      { loc: 'parc', efect: 'gri viteza', actori: [KE('fericit', 50, 62, 38, { a: 'zboara' }), E('🟢', 62, 48, 8, { a: 'zboara' })], sunet: 'ZUUM!', text: 'Kooli zboară cu vopseaua verde peste tot parcul.' },
      { loc: 'parc', actori: [ANA(34, 90, 26, { a: 'sare' }), MATEI(52, 90, 26, { a: 'sare' }), E('🐸', 68, 92, 10, { a: 'sare' }), E('🍀', 22, 92, 8)], efect: 'scantei', centru: [50, 50], text: 'Iarba, frunzele și broscuțele sunt iar verzi!' },
      { loc: 'parc', actori: [KE('ganditor', 24, 92, 42), U('fericit', 84, 90, 24), E('🍀', 78, 70, 9)], baloane: [{ a: 0, t: 'De ce iubește umbra culorile?', fel: 'gand' }], text: 'După un copac, umbra ține o frunză verde. Și zâmbește!' },
    ],
  },
  {
    id: 'kf2-05', nr: 5, icon: '🟠', titlu: 'Morcovii lui Iepu',
    panouri: [
      { loc: 'piata', efect: 'gri', actori: [M('iepu', 'trist', 50, 92, 38)], decor: [['🥕', 22, 80, 8], ['🥕', 30, 80, 8], ['🥕', 70, 80, 8], ['🥕', 78, 80, 8]], text: 'În piață, iepurașul Iepu vinde morcovi. Dar este trist.' },
      { loc: 'piata', efect: 'gri', actori: [M('iepu', 'trist', 64, 92, 38)], decor: [['🥕', 22, 86, 10], ['🥕', 32, 86, 10], ['🥕', 42, 86, 10]], baloane: [{ a: 0, t: 'Morcovii mei sunt gri!' }], text: 'Morcovii nu mai sunt portocalii. Nimeni nu îi cumpără.' },
      { loc: 'piata', efect: 'gri', actori: [KE('curios', 26, 92, 42), Z('mirat', 46, 52, 12, { a: 'pluteste' }), M('iepu', 'curios', 74, 92, 36)], baloane: [{ a: 1, t: 'Lipsește portocaliul!' }], text: 'Kooli și Zum vin să ajute.' },
      { loc: 'casa', efect: 'gri', actori: [M('penso', 'fericit', 70, 92, 40), E('🔴', 28, 60, 10), E('🟡', 44, 60, 10)], text: 'Penso le dă un sfat: roșu și galben fac portocaliu.' },
      { loc: 'piata', efect: 'gri scantei', centru: [50, 50], actori: [E('🔴', 38, 60, 10, { a: 'sare' }), E('🟡', 62, 60, 10, { a: 'sare' }), E('🟠', 50, 84, 18, { a: 'creste', intarziere: 1 })], sunet: 'FLIȘ!', text: 'Kooli amestecă roșu cu galben. Iată portocaliul!' },
      { loc: 'piata', efect: 'gri', actori: [KE('trist', 50, 94, 46, { slab: true })], decor: [['🥕', 80, 86, 8], ['🥕', 86, 86, 8]], text: 'Kooli a pictat toată dimineața. Puterea lui a obosit iar.' },
      { loc: 'piata', efect: 'gri', actori: [K('curios', 28, 94, 40, { slab: true }), M('cifo', 'salut', 70, 92, 38)], baloane: [{ a: 1, t: 'Hai să socotim!' }], text: 'Vine Cifo, profesorul de matematică. Are o idee.' },
      { loc: 'piata', faraDecor: true, efect: 'gri', actori: [E('🥕', 16, 80, 14), E('🥕', 27, 80, 14), E('🥕', 38, 80, 14), E('➕', 50, 76, 9), E('🥕', 62, 80, 14), E('🥕', 73, 80, 14), E('❓', 87, 78, 12, { a: 'sare' })], text: 'Trei morcovi și încă doi morcovi. Câți sunt în total?' },
      { loc: 'piata', faraDecor: true, efect: 'gri', actori: [K('ganditor', 14, 94, 36, { slab: true }), ...[0, 1, 2, 3, 4].map((i) => E('🥕', 36 + i * 12, 80, 14, { a: 'sare', intarziere: i * 0.5 }))], text: 'Kooli numără: unu, doi, trei, patru, cinci. Trei plus doi fac cinci!' },
      { loc: 'piata', efect: 'gri scantei lumina', centru: [50, 40], actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], sunet: 'ZING!', text: 'Kooli a învățat să adune. Puterea lui revine!' },
      { loc: 'piata', efect: 'gri scantei', centru: [50, 50], actori: [E('🥕', 30, 92, 12, { a: 'sare' }), E('🍊', 36, 62, 10, { a: 'sare' }), M('iepu', 'fericit', 52, 92, 38, { a: 'sare' }), E('🎃', 74, 92, 14), E('🦊', 90, 92, 12)], baloane: [{ a: 2, t: 'Mulțumesc, Kooli!' }], text: 'Portocaliul se întoarce! Morcovii, portocalele și dovlecii strălucesc iar.' },
      { loc: 'piata', efect: 'gri', actori: [MATEI(36, 92, 28), E('🖌️', 58, 70, 14, { a: 'leagana' })], zoom: 1, text: 'Lângă tarabă, Matei găsește o pensulă mică. Este pensula umbrei!' },
    ],
  },
  {
    id: 'kf2-06', nr: 6, icon: '🟣', titlu: 'Pensula pierdută',
    panouri: [
      { loc: 'gradina', efect: 'gri', actori: [M('frunzi', 'trist', 60, 92, 38)], decor: [['🍇', 26, 60, 10], ['🍇', 36, 64, 10], ['🍆', 82, 90, 10]], text: 'În grădina lui Frunzi, strugurii și vinetele sunt gri.' },
      { loc: 'gradina', efect: 'gri', actori: [ANA(24, 90, 26), MATEI(40, 90, 26), M('frunzi', 'ganditor', 72, 92, 38)], baloane: [{ a: 2, t: 'Lipsește culoarea mov!' }], text: 'Ce culori trebuie amestecate de data aceasta?' },
      { loc: 'gradina', efect: 'gri', actori: [ANA(24, 92, 28), E('🔴', 46, 48, 10, { a: 'sare' }), E('🔵', 70, 48, 10, { a: 'sare', intarziere: 0.5 })], text: 'Ana își amintește: roșu și albastru fac mov.' },
      { loc: 'gradina', efect: 'gri scantei', centru: [60, 50], actori: [KE('bravo', 28, 92, 44), E('🟣', 62, 74, 18, { a: 'creste' })], sunet: 'FLIȘ!', text: 'Kooli amestecă și… iată movul!' },
      { loc: 'gradina', efect: 'gri scantei', centru: [50, 50], actori: [E('🍇', 22, 66, 12, { a: 'sare' }), M('frunzi', 'fericit', 50, 92, 38, { a: 'sare' }), E('🍆', 78, 90, 12, { a: 'sare' })], text: 'Strugurii și vinetele sunt iar mov. Frunzi sare de bucurie!' },
      { loc: 'gradina', actori: [M('frunzi', 'salut', 26, 92, 38), E('🌷', 62, 90, 34)], text: 'Frunzi le arată o floare: rădăcina, tulpina, frunzele și floarea.' },
      { loc: 'gradina', actori: [KE('bravo', 50, 94, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', text: 'Kooli a aflat ceva nou: rădăcina hrănește floarea. Puterea lui crește!' },
      { loc: 'gradina-noapte', actori: [E('🖌️', 50, 88, 10), E('🌳', 82, 90, 34), E('👀', 80, 70, 6)], text: 'Seara, prietenii lasă pensula pe iarbă. Apoi se ascund.' },
      { loc: 'gradina-noapte', actori: [E('🖌️', 50, 88, 10), U('siret', 36, 92, 30, { a: 'intra-st' })], text: 'Pe furiș, umbra vine după pensula ei.' },
      { loc: 'gradina-noapte', efect: 'lumina', centru: [26, 60], actori: [KE('salut', 26, 92, 42), U('trist', 66, 92, 30, { a: 'tremura' })], baloane: [{ a: 0, t: 'Bună! Nu-ți fie frică!' }, { a: 1, t: 'Lumina mă șterge!' }], text: 'Kooli iese încet. Dar umbra se sperie de lumina lui.' },
      { loc: 'munte', efect: 'intuneric', centru: [56, 76], raza: 26, actori: [U('trist', 70, 92, 22, { a: 'pleaca-dr' })], decor: [['🕳️', 78, 88, 18]], text: 'Umbra fuge până la munte și intră într-o peșteră întunecată.' },
      { loc: 'gradina-noapte', actori: [KE('ganditor', 40, 92, 46), Z('mirat', 66, 50, 14, { a: 'pluteste' })], baloane: [{ a: 0, t: 'De ce se teme de lumină?', fel: 'gand' }], text: 'Mâine, prietenii vor merge la peșteră.' },
    ],
  },
  {
    id: 'kf2-07', nr: 7, icon: '🏔️', titlu: 'Peștera fără lumină',
    panouri: [
      { loc: 'munte', actori: [KE('fericit', 16, 92, 40), ANA(34, 92, 24), MATEI(48, 92, 24), Z('fericit', 62, 50, 10, { a: 'pluteste' }), B('fericit', 80, 40, 24, { a: 'pluteste' })], text: 'Dimineața, prietenii urcă pe munte. Caută peștera umbrei.' },
      { loc: 'munte', actori: [KE('curios', 20, 92, 40), MATEI(36, 92, 24, { a: 'tremura' })], decor: [['🕳️', 66, 90, 30]], baloane: [{ a: 1, t: 'Brr! Ce întuneric!' }], text: 'Iat-o! O gură de peșteră, neagră ca noaptea.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'intuneric', centru: [44, 66], raza: 12, actori: [KE('curios', 44, 92, 44)], decor: [['🪨', 20, 92, 12], ['🪨', 80, 92, 14]], text: 'Înăuntru nu se vede nimic. Kooli își aprinde creștetul.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [50, 40], actori: [KE('bravo', 14, 94, 36), E('🍎', 30, 50, 12), E('🌻', 44, 64, 14), E('🐬', 58, 46, 14), E('🌳', 74, 66, 16), E('🌈', 86, 44, 14)], sunet: 'UAU!', sunetPoz: [44, 20], text: 'Pe pereți sunt desene în toate culorile!' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [60, 46], actori: [K('fericit', 60, 64, 26, { a: 'leagana' }), KE('curios', 24, 94, 40)], text: 'Este desenat chiar și Kooli, cu pelerina lui galbenă!' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'intuneric', centru: [74, 74], raza: 16, actori: [U('trist', 74, 92, 30)], text: 'Într-un colț stă umbra. Este tristă și ghemuită.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [30, 60], actori: [KE('curios', 30, 92, 42), U('trist', 72, 92, 30)], baloane: [{ a: 0, t: 'De ce ai luat culorile?' }], text: 'Kooli se apropie încet și blând.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'intuneric', centru: [50, 66], raza: 30, actori: [U('trist', 50, 90, 44)], zoom: true, text: 'Umbra spune: „Mă numesc Umbrel. Aici este mereu întuneric și gri.”' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'intuneric', centru: [50, 66], raza: 30, actori: [U('trist', 50, 90, 44)], text: '„Voiam și eu culori. Nu știam că orașul rămâne fără ele.”' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [18, 60], actori: [KE('ganditor', 18, 92, 38), ANA(36, 92, 24), B('trist', 62, 46, 26), U('trist', 84, 92, 28)], baloane: [{ a: 2, t: 'Și eu am fost singur.' }], text: 'Prietenii înțeleg: Umbrel era singur în întuneric.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [28, 60], actori: [KE('salut', 28, 92, 42), U('trist', 74, 92, 30, { a: 'tremura' })], baloane: [{ a: 0, t: 'Vino afară, la lumină!' }, { a: 1, t: 'Nu! Lumina mă șterge!' }], text: 'Dar Umbrel nu vrea să iasă.' },
      { loc: 'munte', actori: [KE('ganditor', 40, 92, 46), Z('mirat', 64, 50, 12, { a: 'pluteste' })], decor: [['🕳️', 84, 90, 22]], text: 'Este adevărat că lumina șterge umbrele? Kooli trebuie să afle.' },
    ],
  },
  {
    id: 'kf2-08', nr: 8, icon: '🔦', titlu: 'Umbra și lumina',
    panouri: [
      { loc: 'laborator', actori: [KE('curios', 28, 92, 42), M('labo', 'salut', 70, 92, 38)], baloane: [{ a: 0, t: 'Cum apare o umbră?' }], text: 'Kooli merge la Labo, cercetătorul orașului.' },
      { loc: 'laborator', efect: 'lumina', centru: [22, 60], actori: [E('🔦', 22, 66, 12), E('🧸', 46, 90, 16)], text: 'Labo aprinde o lanternă. În fața ei pune un ursuleț.' },
      { loc: 'laborator', efect: 'lumina', centru: [22, 60], actori: [E('🔦', 22, 66, 12), E('🧸', 46, 90, 16), E('👤', 60, 50, 24)], sunet: 'OH!', text: 'Pe perete apare umbra ursulețului!' },
      { loc: 'laborator', efect: 'intuneric', centru: [50, -40], raza: 0, actori: [E('🔦', 22, 66, 12), E('🧸', 46, 90, 16)], sunet: 'CLIC!', text: 'Labo stinge lanterna. Și umbra dispare odată cu lumina!' },
      { loc: 'laborator', efect: 'scantei lumina', centru: [50, 40], actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], sunet: 'ZING!', text: 'Kooli înțelege: fără lumină nu există umbră! Asta este ceva nou.' },
      { loc: 'munte', efect: 'viteza', actori: [KE('fericit', 40, 64, 38, { a: 'fulger' })], decor: [['🕳️', 80, 90, 22]], sunet: 'ZUUM!', text: 'Kooli zboară ca fulgerul înapoi la peșteră.' },
      { loc: 'casa-noapte', faraDecor: true, efect: 'lumina', centru: [28, 60], actori: [KE('salut', 28, 92, 42), U('trist', 72, 92, 30)], baloane: [{ a: 0, t: 'Lumina nu te șterge!' }], text: 'Kooli îi spune lui Umbrel ce a aflat.' },
      { loc: 'munte', actori: [U('trist', 60, 92, 30, { a: 'intra-st' })], decor: [['🕳️', 84, 90, 22], ['☀️', 14, 20, 14]], text: 'Umbrel iese încet din peșteră, la soare.' },
      { loc: 'munte', actori: [U('fericit', 50, 92, 46, { a: 'creste' })], decor: [['☀️', 14, 20, 14]], sunet: 'UAU!', text: 'Nu a dispărut! La soare, Umbrel este mai mare ca oricând.' },
      { loc: 'munte', efect: 'inimi', centru: [50, 40], actori: [U('fericit', 50, 92, 36, { a: 'sare' })], decor: [['☀️', 14, 20, 14]], baloane: [{ a: 0, t: 'Lumina e prietena mea!' }], text: 'Umbrel râde și sare de bucurie.' },
      { loc: 'munte', actori: [U('trist', 66, 92, 32), ...BORCAN('🌸', 24, 92, 14), ...BORCAN('🟤', 40, 92, 14)], text: 'Apoi spune: „Iertați-mă! Vă dau înapoi și ultimele borcănele.”' },
      { loc: 'munte', efect: 'inimi', centru: [52, 46], actori: [KE('fericit', 20, 92, 40), U('fericit', 50, 92, 32), B('fericit', 80, 42, 24, { a: 'pluteste' })], text: '„Te iertăm, Umbrel! Vino mâine la serbarea culorilor.”' },
    ],
  },
  {
    id: 'kf2-09', nr: 9, icon: '🎨', titlu: 'Serbarea culorilor',
    panouri: [
      { loc: 'oras', actori: [ANA(38, 90, 26, { a: 'sare' }), MATEI(60, 90, 26, { a: 'sare' })], efect: 'scantei', centru: [50, 40], text: 'Orașul Isteț strălucește iar în toate culorile.' },
      { loc: 'piata', actori: [M('penso', 'fericit', 30, 92, 38), E('🖼️', 56, 76, 14), E('🎨', 72, 92, 12)], decor: [['🎈', 92, 40, 10]], text: 'În piață începe serbarea culorilor. Fiecare pictează ceva.' },
      { loc: 'piata', actori: [U('trist', 80, 92, 28)], baloane: [{ a: 0, t: 'Oare mă vor primi?', fel: 'gand' }], text: 'Umbrel stă deoparte. Îi este rușine.' },
      { loc: 'piata', actori: [ANA(40, 92, 26), U('fericit', 66, 92, 28)], baloane: [{ a: 0, t: 'Vino să pictezi cu noi!' }], text: 'Ana vine la el și îl invită.' },
      { loc: 'piata', faraDecor: true, decor: [['🧱', 41, 88, 18], ['🧱', 51, 88, 18], ['🧱', 61, 88, 18], ['🧱', 71, 88, 18], ['🧱', 81, 88, 18], ['🧱', 91, 88, 18], ['🧱', 41, 70, 18], ['🧱', 51, 70, 18], ['🧱', 61, 70, 18], ['🧱', 71, 70, 18], ['🧱', 81, 70, 18], ['🧱', 91, 70, 18]], actori: [U('fericit', 18, 92, 32), E('🖌️', 30, 62, 10, { a: 'leagana' }), E('🌸', 48, 82, 14), E('🏡', 66, 84, 18), E('⚡', 84, 82, 14)], sunet: 'FLIȘ!', text: 'Umbrel pictează un zid întreg: flori, case și un fulger.' },
      { loc: 'piata', efect: 'ploaie curcubeu', actori: [B('fericit', 40, 34, 28, { a: 'pluteste' })], decor: [['☀️', 86, 22, 14]], text: 'Bombănel aduce o ploaie mică. Pe cer apare curcubeul!' },
      { loc: 'piata', faraDecor: true, efect: 'curcubeu', actori: [MATEI(24, 92, 28), ...['🔴', '🟠', '🟡', '🟢', '🔵', '🫐', '🟣'].map((c, i) => E(c, 40 + i * 8, 80, 8, { a: 'sare', intarziere: i * 0.4 }))], text: 'Matei numără culorile curcubeului. Sunt șapte!' },
      { loc: 'piata-noapte', efect: 'lumina', centru: [16, 60], actori: [KE('bravo', 16, 92, 36), U('fericit', 54, 92, 34, { a: 'leagana' }), E('🐇', 74, 70, 12, { a: 'sare' }), E('🦋', 86, 52, 10, { a: 'pluteste' })], text: 'Seara, Kooli face lumină, iar Umbrel joacă un teatru de umbre.' },
      { loc: 'piata-noapte', actori: [ANA(24, 92, 26, { a: 'sare' }), MATEI(42, 92, 26, { a: 'sare' }), E('👏', 58, 80, 10, { a: 'sare' }), U('fericit', 80, 92, 30)], baloane: [{ a: 1, t: 'Bravo, Umbrel!' }], text: 'Toți aplaudă. Umbrel are și el un dar: jocul cu umbrele.' },
      { loc: 'munte', actori: [E('🏮', 58, 74, 12, { a: 'leagana' }), E('🖼️', 30, 90, 14), U('fericit', 82, 92, 28)], decor: [['🕳️', 70, 90, 24]], efect: 'lumina', centru: [58, 66], text: 'La peșteră, Kooli pune un felinar. Copiii îi dăruiesc lui Umbrel un tablou.' },
      { loc: 'piata-noapte', efect: 'inimi', centru: [50, 40], actori: [KE('fericit', 12, 92, 34), ANA(28, 92, 22), MATEI(42, 92, 22), U('fericit', 60, 92, 28), B('fericit', 80, 46, 22), Z('fericit', 90, 70, 10, { a: 'sare' })], text: 'Acum Umbrel are prieteni. Iar orașul are culori și o umbră veselă.' },
    ],
  },
  {
    id: 'kf2-10', nr: 10, icon: '🕰️', titlu: 'Ceasul cel mare', final: 'va-urma',
    panouri: [
      { loc: 'piata', actori: [ANA(38, 92, 26), MATEI(58, 92, 26)], decor: [['🕗', 14, 42, 14]], text: 'Este dimineață. Pe clădirea din piață stă ceasul cel mare al orașului.' },
      { loc: 'piata', actori: [M('clepsi', 'salut', 62, 92, 38)], decor: [['🕗', 14, 42, 14]], baloane: [{ a: 0, t: 'Tic-tac! Bună dimineața!' }], text: 'Clepsi, ceasornicarul, are grijă de el în fiecare zi.' },
      { loc: 'scoala', actori: [M('clepsi', 'fericit', 18, 92, 34), E('🕒', 50, 50, 26), K('curios', 84, 94, 36)], text: 'La școală, Clepsi îi învață pe copii să citească ceasul.' },
      { loc: 'scoala', actori: [E('🕒', 50, 66, 40, { a: 'leagana' })], zoom: true, text: 'Acul mare este sus, la doisprezece. Acul mic arată ora: este ora trei!' },
      { loc: 'scoala', efect: 'scantei lumina', centru: [50, 40], actori: [KE('bravo', 50, 94, 52, { a: 'creste' })], sunet: 'ZING!', text: 'Kooli a învățat să citească ora. Puterea lui strălucește!' },
      { loc: 'piata', actori: [U('fericit', 30, 92, 30), E('🎈', 54, 50, 12, { a: 'pluteste' }), E('🎂', 72, 92, 14)], decor: [['🕚', 14, 42, 14]], baloane: [{ a: 0, t: 'O petrecere pentru mine?' }], text: 'La ora doisprezece, orașul face o petrecere pentru Umbrel.' },
      { loc: 'piata', actori: [KE('curios', 30, 92, 40), ANA(52, 92, 24), MATEI(70, 92, 24)], decor: [['🕚', 14, 42, 14]], baloane: [{ a: 1, t: 'Încă puțin!' }], text: 'Ceasul arată ora unsprezece. Mai este doar o oră!' },
      { loc: 'piata', actori: [E('🕚', 50, 76, 46, { a: 'leagana' })], zoom: true, sunet: 'TIC-TAC!', text: 'Tic… tac… tic… tac…' },
      { loc: 'piata', actori: [E('🕚', 50, 76, 46)], zguduie: true, sunet: 'CLONC!', text: 'Deodată, ceasul cel mare se oprește.' },
      { loc: 'piata', actori: [ANA(20, 80, 24), MATEI(38, 92, 24), E('🐦', 56, 30, 8), E('🎈', 70, 44, 12), KE('curios', 80, 92, 38)], baloane: [{ a: 4, t: 'Ana? Matei? Mă auziți?', dx: -12 }], text: 'Totul s-a oprit odată cu el. Chiar și pasărea din aer!' },
      { loc: 'piata', actori: [KE('ganditor', 38, 92, 46), Z('speriat', 64, 50, 14, { a: 'tremura' })], decor: [['🕚', 14, 42, 14]], text: 'Doar Kooli și Zum se mai mișcă. Ce s-a întâmplat cu timpul? Va urma…' },
    ],
  },
];
