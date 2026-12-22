// ⚡ Kooli Fulger · Volumul 1 (clasa pregătitoare): „Scânteia lui Kooli”.
// Pentru copiii care încă nu citesc: imaginile spun povestea, iar jos e câte o propoziție scurtă, citită de Kooli.
// Personaje: Kooli (super-eroul), Zum (scânteia prietenă), Bombănel (norul morocănos, singur și trist,
// care la final devine prieten), Ana și Matei (copiii din Orașul Isteț). Fără răni, fără sperieturi mari.
const K = (e, x, y, m, rest = {}) => ({ p: 'kooli', e, x, y, m, ...rest });
const KE = (e, x, y, m, rest = {}) => K(e, x, y, m, { erou: true, ...rest });
const Z = (e, x, y, m, rest = {}) => ({ p: 'zum', e, x, y, m, ...rest });
const B = (e, x, y, m, rest = {}) => ({ p: 'bombanel', e, x, y, m, ...rest });
const E = (em, x, y, m, rest = {}) => ({ em, x, y, m, ...rest });
const ANA = (x, y = 90, m = 24, rest = {}) => E('👧', x, y, m, rest);
const MATEI = (x, y = 90, m = 24, rest = {}) => E('🧒', x, y, m, rest);

export default [
  {
    id: 'kf1-01', nr: 1, icon: '⚡', titlu: 'Scânteia căzută din nor',
    panouri: [
      { loc: 'casa-noapte', actori: [K('ganditor', 46, 92, 50)], decor: [['🌧️', 18, 38, 10]], text: 'Este seară în Orașul Isteț. Afară plouă tare.' },
      { loc: 'furtuna', actori: [], efect: 'fulger ploaie', sunet: 'BUM!', text: 'Un fulger mare luminează cerul.' },
      { loc: 'oras-noapte', actori: [K('curios', 50, 94, 44)], efect: 'intuneric', centru: [50, 70], raza: 14, text: 'Pac! Toate luminile din oraș se sting.' },
      { loc: 'gradina-noapte', actori: [Z('speriat', 40, 88, 12, { a: 'cade' })], efect: 'ploaie', text: 'Ceva mic și galben cade în grădină.' },
      { loc: 'gradina-noapte', actori: [K('curios', 70, 92, 46, { a: 'intra-dr' }), E('☂️', 64, 52, 16, { a: 'intra-dr' }), Z('speriat', 28, 88, 12, { a: 'tremura' })], efect: 'ploaie', text: 'Kooli iese repede afară, cu umbrela.' },
      { loc: 'gradina-noapte', actori: [Z('speriat', 50, 80, 26, { a: 'tremura' })], efect: 'ploaie', zoom: true, text: 'Este o scânteie mică. Îi este frig și frică.' },
      { loc: 'casa', actori: [K('fericit', 40, 92, 50), Z('mirat', 62, 66, 14, { a: 'pluteste' }), E('🧣', 63, 76, 8)], text: 'Kooli o duce în casă și o încălzește.' },
      { loc: 'casa', actori: [Z('fericit', 50, 76, 30, { a: 'sare' })], efect: 'scantei', centru: [50, 50], text: 'Scânteia zâmbește. Ea se numește Zum.' },
      { loc: 'casa', actori: [K('curios', 50, 94, 52), Z('fericit', 47, 50, 12, { a: 'zboara' })], efect: 'scantei', centru: [47, 46], text: 'Zum sare veselă pe creștetul lui Kooli.' },
      { loc: 'casa', actori: [KE('bravo', 50, 94, 60, { a: 'creste' })], efect: 'fulger scantei', centru: [50, 40], zguduie: true, sunet: 'ZZAP!', text: 'Ce se întâmplă? Kooli strălucește ca un fulger!' },
      { loc: 'cer-noapte', actori: [KE('fericit', 50, 80, 50, { a: 'zboara' })], efect: 'viteza', text: 'Acum Kooli are puterea fulgerului.' },
      { loc: 'casa-noapte', actori: [KE('salut', 40, 92, 50), Z('fericit', 70, 60, 16, { a: 'pluteste' })], text: 'Zum îi spune: „Puterea este doar pentru a ajuta.” Kooli promite.' },
    ],
  },
  {
    id: 'kf1-02', nr: 2, icon: '💡', titlu: 'Orașul pe întuneric',
    panouri: [
      { loc: 'oras-noapte', actori: [ANA(35), MATEI(55)], efect: 'intuneric', centru: [45, 78], raza: 10, text: 'Orașul este tot pe întuneric. Copiii nu văd drumul.' },
      { loc: 'casa-noapte', actori: [KE('ganditor', 40, 92, 50), Z('mirat', 66, 52, 14, { a: 'pluteste' })], text: 'Kooli se gândește: „Cum pot să ajut?”' },
      { loc: 'casa-noapte', actori: [KE('bravo', 50, 92, 54)], efect: 'lumina scantei', centru: [50, 40], text: 'Creștetul lui începe să lumineze!' },
      { loc: 'oras-noapte', actori: [KE('fericit', 50, 70, 42, { a: 'fulger' })], efect: 'viteza', sunet: 'ZUUM!', text: 'Kooli zboară ca fulgerul prin oraș.' },
      { loc: 'oras-noapte', actori: [E('🏮', 30, 62, 16), KE('curios', 62, 92, 40)], efect: 'intuneric', centru: [30, 50], raza: 8, text: 'Iată un felinar stins.' },
      { loc: 'oras-noapte', actori: [E('🏮', 30, 62, 16), KE('bravo', 62, 92, 40)], efect: 'lumina scantei', centru: [30, 50], text: 'Zap! Felinarul se aprinde din nou.' },
      { loc: 'oras-noapte', actori: [E('🏮', 12, 62, 12), E('🏮', 38, 62, 12), E('🏮', 64, 62, 12), E('🏮', 90, 62, 12), KE('fericit', 50, 50, 26, { a: 'zboara' })], efect: 'lumina', centru: [50, 50], text: 'Apoi încă unul, și încă unul.' },
      { loc: 'oras-noapte', actori: [ANA(35, 90, 24, { a: 'sare' }), MATEI(60, 90, 24, { a: 'sare' }), KE('salut', 82, 70, 30)], efect: 'lumina', centru: [50, 60], text: 'Ana și Matei văd drumul spre casă. Ce bucurie!' },
      { loc: 'oras-noapte', actori: [B('bosumflat', 80, 30, 24, { a: 'pluteste' }), E('🏠', 50, 86, 20)], text: 'Dar cine stă ascuns după acoperiș?' },
      { loc: 'oras-noapte', actori: [B('bosumflat', 50, 50, 40, { a: 'pleaca-dr' })], zoom: true, text: 'Un nor gri și bosumflat. El suflă: fuuu! Apoi fuge.' },
    ],
  },
  {
    id: 'kf1-03', nr: 3, icon: '💨', titlu: 'Repede, dar cu grijă',
    panouri: [
      { loc: 'oras', actori: [KE('fericit', 40, 92, 46), Z('fericit', 62, 50, 12, { a: 'pluteste' })], text: 'Dimineața, Kooli vrea să învețe să alerge repede.' },
      { loc: 'oras', actori: [KE('bravo', 50, 90, 40, { a: 'alearga' })], efect: 'viteza', sunet: 'FÂȘȘ!', text: 'Unu, doi, trei! Kooli fuge ca fulgerul.' },
      { loc: 'parc', actori: [E('🌾', 50, 90, 30), KE('curios', 50, 66, 30, { a: 'cade' })], efect: 'zguduie', zguduie: true, sunet: 'PUF!', text: 'Ups! Kooli aterizează într-o grămadă de fân.' },
      { loc: 'parc', actori: [KE('fericit', 45, 90, 44), E('🌾', 30, 92, 18), Z('fericit', 70, 50, 12, { a: 'sare' })], text: 'Nu s-a lovit. Râde, cu paie în cap.' },
      { loc: 'parc', actori: [Z('fericit', 50, 70, 26, { a: 'pluteste' })], text: 'Zum îi spune: „Repede, dar cu grijă!”' },
      { loc: 'oras', actori: [E('👵', 70, 92, 28), E('🧺', 78, 92, 10)], text: 'Bunica Lina duce un coș greu la brutărie.' },
      { loc: 'oras', actori: [KE('bravo', 40, 92, 40, { a: 'intra-st' }), E('👵', 70, 92, 28), E('🧺', 42, 60, 10, { a: 'sare' })], efect: 'viteza', text: 'Kooli o ajută, repede, dar cu grijă.' },
      { loc: 'brutarie', actori: [E('👵', 30, 92, 30), KE('fericit', 62, 92, 44), E('🥐', 82, 70, 10, { a: 'sare' })], text: 'Bunica îi dă un corn cald. Mulțumesc, Kooli!' },
      { loc: 'parc', actori: [ANA(40), E('🪁', 75, 30, 16, { a: 'pleaca-dr' })], efect: 'viteza', text: 'Dar în parc, zmeul Anei zboară departe.' },
      { loc: 'parc', actori: [ANA(30, 90, 24), B('bosumflat', 78, 34, 30, { a: 'pluteste' })], text: 'Sus, norul cel gri suflă iar: fuuu!' },
    ],
  },
  {
    id: 'kf1-04', nr: 4, icon: '🪁', titlu: 'Zmeul pierdut',
    panouri: [
      { loc: 'parc', actori: [ANA(45, 90, 30)], decor: [['💧', 50, 52, 5]], text: 'Ana este tristă. Zmeul ei a zburat.' },
      { loc: 'parc', actori: [KE('salut', 50, 70, 42, { a: 'zboara' }), ANA(22, 90, 24)], text: 'Kooli Fulger vine în zbor.' },
      { loc: 'cer', actori: [KE('curios', 40, 70, 40, { a: 'pluteste' }), Z('mirat', 60, 46, 12)], efect: 'viteza', text: 'El caută zmeul printre nori.' },
      { loc: 'cer', actori: [E('🌳', 70, 96, 60), E('🪁', 66, 44, 14, { a: 'leagana' })], text: 'Iată-l! Zmeul s-a agățat într-un copac înalt.' },
      { loc: 'cer', actori: [E('🌳', 70, 96, 60), KE('bravo', 50, 60, 36), E('🪁', 58, 36, 14)], text: 'Kooli îl desprinde ușor, fără să rupă nimic.' },
      { loc: 'cer', actori: [B('bosumflat', 50, 70, 50)], zoom: true, text: 'Deodată, apare norul cel gri.' },
      { loc: 'cer', actori: [KE('curios', 25, 80, 40), B('bosumflat', 70, 66, 44)], text: 'Kooli îl întreabă: „Cine ești tu?”' },
      { loc: 'cer', actori: [KE('ganditor', 25, 80, 40), B('trist', 70, 66, 44)], text: 'Norul spune: „Sunt Bombănel. Nimeni nu se joacă cu mine.”' },
      { loc: 'cer', actori: [KE('trist', 25, 80, 40), B('bosumflat', 70, 66, 44, { a: 'pleaca-dr' })], text: 'Apoi pleacă bosumflat.' },
      { loc: 'parc', actori: [ANA(35, 90, 26, { a: 'sare' }), E('🪁', 62, 40, 14, { a: 'leagana' }), KE('fericit', 80, 90, 36)], text: 'Ana își primește zmeul. Dar Kooli se tot gândește la Bombănel.' },
    ],
  },
  {
    id: 'kf1-05', nr: 5, icon: '🌧️', titlu: 'Ploaia din parc',
    panouri: [
      { loc: 'parc-ploaie', actori: [B('bosumflat', 50, 36, 34, { a: 'pluteste' })], text: 'Luni plouă în parc. Doar în parc!' },
      { loc: 'parc-ploaie', actori: [B('bosumflat', 50, 36, 34, { a: 'pluteste' }), E('🗓️', 82, 30, 12)], text: 'Marți plouă iar. Și miercuri.' },
      { loc: 'oras', actori: [ANA(30, 90, 26), MATEI(50, 90, 26), E('☂️', 40, 62, 18)], text: 'Copiii nu se mai pot juca afară.' },
      { loc: 'oras', actori: [KE('ganditor', 40, 92, 48), Z('mirat', 66, 48, 12, { a: 'pluteste' })], text: 'Kooli se întreabă: „De ce plouă numai în parc?”' },
      { loc: 'cer', actori: [KE('curios', 28, 78, 40, { a: 'zboara' }), B('bosumflat', 70, 62, 44)], text: 'Zboară sus, la Bombănel.' },
      { loc: 'cer', actori: [KE('curios', 28, 78, 40), B('trist', 70, 62, 44)], text: 'Bombănel plânge. Ploaia sunt lacrimile lui.' },
      { loc: 'cer', actori: [B('trist', 50, 70, 52)], zoom: true, text: '„Toți se joacă în parc. Pe mine nu mă cheamă nimeni.”' },
      { loc: 'cer', actori: [KE('ganditor', 30, 80, 42), B('trist', 70, 66, 40)], text: 'Kooli înțelege: Bombănel este singur.' },
      { loc: 'cer', actori: [KE('bravo', 50, 84, 52)], efect: 'lumina scantei', centru: [50, 40], decor: [['💡', 50, 18, 14]], text: 'Deodată, în capul lui Kooli se aprinde un gând-fulger!' },
      { loc: 'cer', actori: [KE('fericit', 30, 80, 42), B('mirat', 70, 66, 40)], text: '„Bombănel, am o idee. Mâine vei vedea!”' },
    ],
  },
  {
    id: 'kf1-06', nr: 6, icon: '🔋', titlu: 'Puterea obosită',
    panouri: [
      { loc: 'oras', actori: [KE('fericit', 50, 70, 40, { a: 'zboara' })], efect: 'viteza', text: 'Toată ziua, Kooli ajută pe toată lumea.' },
      { loc: 'oras', actori: [E('🚦', 30, 80, 30), KE('bravo', 60, 92, 40)], efect: 'scantei', centru: [30, 50], text: 'Repară semaforul. Aprinde ceasul din piață.' },
      { loc: 'oras', actori: [KE('trist', 50, 94, 46, { slab: true })], text: 'Seara, creștetul lui abia mai strălucește.' },
      { loc: 'oras', actori: [KE('trist', 40, 94, 46, { slab: true }), Z('trist', 66, 56, 14)], text: '„Zum, puterea mea a obosit”, spune Kooli.' },
      { loc: 'oras', actori: [Z('fericit', 50, 72, 28, { a: 'pluteste' })], text: 'Zum zâmbește: „Te încarci când afli ceva nou!”' },
      { loc: 'scoala', actori: [ANA(28, 92, 26), MATEI(72, 92, 26), K('curios', 50, 94, 40, { slab: true })], text: 'Ana și Matei îl duc la școală.' },
      { loc: 'scoala', actori: [ANA(28, 92, 26), K('curios', 50, 94, 40)], decor: [['☀️', 40, 46, 8], ['🌧️', 60, 46, 8], ['🌈', 50, 60, 10]], text: 'Ei îi arată ceva: soare și ploaie fac curcubeu!' },
      { loc: 'scoala', actori: [KE('bravo', 50, 94, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', text: 'Kooli a aflat ceva nou. Puterea revine!' },
      { loc: 'scoala', actori: [KE('ganditor', 50, 94, 50)], decor: [['🌈', 50, 30, 14]], text: 'Curcubeu… Ploaie… Bombănel!' },
      { loc: 'scoala', actori: [KE('fericit', 50, 94, 50, { a: 'sare' }), ANA(22, 92, 24), MATEI(78, 92, 24)], text: '„Acum știu cum îl putem ajuta pe Bombănel!”' },
    ],
  },
  {
    id: 'kf1-07', nr: 7, icon: '🌈', titlu: 'Curcubeul lui Bombănel',
    panouri: [
      { loc: 'piata', actori: [ANA(30), MATEI(46), E('🎈', 70, 50, 12, { a: 'pluteste' })], decor: [['🎶', 60, 40, 8]], text: 'Azi este serbare în piața orașului.' },
      { loc: 'cer', actori: [KE('salut', 30, 80, 40, { a: 'zboara' }), B('bosumflat', 70, 66, 40)], text: 'Kooli zboară la Bombănel.' },
      { loc: 'cer', actori: [KE('fericit', 30, 80, 40), B('mirat', 70, 66, 40)], text: '„Vino cu mine. Avem nevoie de tine!”' },
      { loc: 'cer', actori: [B('mirat', 50, 66, 46)], zoom: true, text: '„De mine? Chiar de mine?” se miră Bombănel.' },
      { loc: 'piata', actori: [B('mirat', 50, 36, 34, { a: 'pluteste' })], efect: 'ploaie', decor: [['☀️', 86, 22, 14]], text: 'Bombănel lasă o ploaie mică, mică. Soarele strălucește.' },
      { loc: 'piata', actori: [B('mirat', 30, 34, 26)], efect: 'curcubeu', decor: [['☀️', 86, 22, 14]], text: 'Și pe cer apare un curcubeu mare!' },
      { loc: 'piata', actori: [ANA(30, 90, 24, { a: 'sare' }), MATEI(50, 90, 24, { a: 'sare' }), E('👏', 70, 80, 12, { a: 'sare' })], efect: 'curcubeu', text: 'Copiii aplaudă: „Bravo, Bombănel!”' },
      { loc: 'piata', actori: [B('fericit', 50, 60, 50, { a: 'sare' })], efect: 'curcubeu inimi', centru: [50, 30], text: 'Bombănel zâmbește pentru prima dată.' },
      { loc: 'piata', actori: [KE('bravo', 30, 92, 42), B('fericit', 70, 54, 34), Z('fericit', 50, 40, 12, { a: 'sare' })], efect: 'curcubeu', text: 'Kooli spune: „Fiecare are un dar. Al tău este curcubeul!”' },
    ],
  },
  {
    id: 'kf1-08', nr: 8, icon: '🙈', titlu: 'Bombănel vine la joacă',
    panouri: [
      { loc: 'parc', actori: [ANA(30, 90, 24), MATEI(50, 90, 24)], decor: [['☀️', 86, 20, 16], ['🥵', 70, 70, 10]], text: 'Este foarte cald în parc.' },
      { loc: 'parc', actori: [ANA(30, 90, 24), MATEI(50, 90, 24), B('fericit', 40, 34, 30, { a: 'intra-dr' })], text: 'Bombănel vine și le face umbră.' },
      { loc: 'parc', actori: [ANA(30, 90, 24, { a: 'sare' }), MATEI(50, 90, 24), B('fericit', 40, 34, 30)], text: '„Ce răcoare! Mulțumim, Bombănel!”' },
      { loc: 'parc', actori: [MATEI(30, 90, 26), B('mirat', 66, 40, 34)], text: 'Matei întreabă: „Vrei să te joci de-a v-ați ascunselea?”' },
      { loc: 'parc', actori: [B('fericit', 50, 50, 46, { a: 'sare' })], efect: 'inimi', centru: [50, 30], text: '„Da! Da! Da!” strigă Bombănel.' },
      { loc: 'parc', actori: [E('🌳', 30, 82, 36), B('fericit', 30, 38, 22, { a: 'leagana' })], decor: [['👀', 30, 40, 5]], text: 'Bombănel se ascunde după un copac. Dar se vede!' },
      { loc: 'parc', actori: [ANA(40, 90, 24, { a: 'sare' }), MATEI(60, 90, 24, { a: 'sare' }), B('fericit', 50, 40, 26)], text: 'Toți râd. Bombănel râde cel mai tare.' },
      { loc: 'parc', actori: [B('trist', 50, 50, 40)], text: '„Iertați-mă că am suflat în lumini și în zmeu.”' },
      { loc: 'parc', actori: [KE('fericit', 25, 92, 40), ANA(50), MATEI(66), B('fericit', 82, 44, 30)], efect: 'inimi', centru: [55, 40], text: '„Te iertăm! Acum ești prietenul nostru.”' },
    ],
  },
  {
    id: 'kf1-09', nr: 9, icon: '🎄', titlu: 'Serbarea luminilor',
    panouri: [
      { loc: 'piata-noapte', actori: [ANA(30), MATEI(70)], text: 'Vine iarna. În piață este un brad mare.' },
      { loc: 'piata-noapte', actori: [E('👨‍💼', 30, 92, 28)], efect: 'intuneric', centru: [50, 50], raza: 18, text: 'Dar luminițele bradului nu se aprind.' },
      { loc: 'piata-noapte', actori: [KE('curios', 30, 92, 40), Z('mirat', 50, 50, 12)], text: 'Kooli și Zum vin să vadă.' },
      { loc: 'piata-noapte', actori: [KE('bravo', 26, 92, 44)], efect: 'scantei lumina', centru: [50, 46], sunet: 'ZZAP!', text: 'Kooli trimite o scânteie mică spre brad.' },
      { loc: 'piata-noapte', actori: [ANA(28, 92, 24, { a: 'sare' }), MATEI(72, 92, 24, { a: 'sare' })], efect: 'lumina scantei', centru: [50, 46], text: 'Bradul se aprinde în mii de culori!' },
      { loc: 'iarna-noapte', actori: [B('fericit', 50, 34, 34, { a: 'pluteste' })], text: 'Bombănel aduce ceva special: fulgi de nea!' },
      { loc: 'iarna', actori: [ANA(30, 90, 24, { a: 'sare' }), MATEI(50, 90, 24, { a: 'sare' }), E('⛄', 74, 90, 20)], text: 'Copiii fac un om de zăpadă.' },
      { loc: 'piata-noapte', actori: [E('👨‍💼', 24, 92, 30), KE('bravo', 58, 92, 46), E('🏅', 58, 58, 10, { a: 'creste' })], efect: 'scantei', centru: [58, 50], text: 'Primarul îi dă lui Kooli o medalie.' },
      { loc: 'piata-noapte', actori: [KE('fericit', 30, 92, 40), B('fericit', 60, 44, 30), Z('fericit', 80, 50, 12), ANA(48), MATEI(64)], efect: 'inimi', centru: [55, 40], text: 'Kooli spune: „Adevărații eroi sunt prietenii mei!”' },
    ],
  },
  {
    id: 'kf1-10', nr: 10, icon: '🎨', titlu: 'Unde au dispărut culorile?', final: 'va-urma',
    panouri: [
      { loc: 'casa', actori: [K('doarme', 50, 94, 44)], decor: [['💤', 64, 46, 10]], text: 'Este dimineață. Kooli se trezește.' },
      { loc: 'casa', actori: [K('curios', 30, 94, 44)], decor: [['🪟', 70, 56, 28]], text: 'Se uită pe fereastră și…' },
      { loc: 'oras-gri', actori: [], zoom: false, sunet: 'OH!', text: 'Orașul este tot gri! Nu mai are culori!' },
      { loc: 'oras-gri', actori: [ANA(30), MATEI(50), E('🎈', 70, 50, 12)], text: 'Și jucăriile sunt gri. Și florile. Și baloanele.' },
      { loc: 'oras-gri', actori: [KE('curios', 30, 92, 40), B('mirat', 70, 44, 34)], text: 'Kooli se uită la Bombănel.' },
      { loc: 'oras-gri', actori: [KE('ganditor', 30, 92, 40), B('trist', 70, 44, 34)], text: '„Nu am fost eu!” spune Bombănel. „Eu sunt prietenul vostru.”' },
      { loc: 'oras-gri', actori: [{ p: 'umbrel', e: 'siret', x: 80, y: 92, m: 34, a: 'pleaca-dr' }, E('🖌️', 74, 66, 10, { a: 'pleaca-dr' })], text: 'Deodată, o umbră trece repede pe stradă. Ține în mână o pensulă.' },
      { loc: 'oras-gri', actori: [KE('ganditor', 40, 92, 48), Z('mirat', 64, 46, 14)], zoom: true, text: 'Cine este umbra? Și unde a dus culorile?' },
      { loc: 'oras-gri', actori: [KE('bravo', 50, 70, 46, { a: 'zboara' })], efect: 'viteza scantei', centru: [50, 40], text: 'Kooli Fulger pornește pe urmele ei. Va urma…' },
    ],
  },
];
