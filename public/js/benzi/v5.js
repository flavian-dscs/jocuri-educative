// ⚡ Kooli Fulger · Volumul 5 (clasa a IV-a): „Orașul din nori”.
// După Furtuna de litere, pe cer apare un mesaj de la familia lui Zum: Marea Scânteie, inima cetății scânteilor de
// deasupra Furtunii celei Mari, se stinge. Kooli, Zum și Bombănel zboară spre nord, după Steaua Polară; Ana și Matei
// rămân la sol, la stația lui Labo, și îi ajută prin radio. Norii au încetat să mai tune din cauza lui Tunețel, un
// norișor de furtună căruia îi e rușine: primul lui tunet (chiar noaptea în care Zum a căzut din nor) a speriat un
// copil. Copiii îl învață că tunetul e doar un sunet și că există reguli de siguranță; furtuna revine, dar Marea
// Scânteie a stat prea mult fără scântei noi. Echipa aduce trei sferturi din putere; ultimul sfert îl poate da doar
// o putere de fulger întreagă. Kooli își dă puterea, pentru binele tuturor. La final, învățând ceva nou, pe creștetul
// lui se aprinde o scânteie mică, a lui pentru totdeauna, iar o stea străină pornește spre Orașul Isteț (sezonul doi).
// Ce se învață la clasa a IV-a: punctele cardinale și Steaua Polară, cum se formează fulgerul (electricitatea din
// nori), circuitul electric închis, conductori și izolatori (și siguranța cu curentul), circuitul apei în natură,
// tunetul (lumina e mai rapidă decât sunetul, numărăm secundele și împărțim la trei), regulile de siguranță la
// furtună, paratrăsnetul, fracțiile (sferturi), reflexia luminii, energia din apă, vânt și soare.
// Bandă desenată completă: pagini de 2–4 panouri, casete de povestitor, baloane, gânduri, strigăte.
const K = (e, x, y, m, rest = {}) => ({ p: 'kooli', e, x, y, m, ...rest });
const KE = (e, x, y, m, rest = {}) => K(e, x, y, m, { erou: true, ...rest });
const Z = (e, x, y, m, rest = {}) => ({ p: 'zum', e, x, y, m, ...rest });
const B = (e, x, y, m, rest = {}) => ({ p: 'bombanel', e, x, y, m, ...rest });
const U = (e, x, y, m, rest = {}) => ({ p: 'umbrel', e, x, y, m, ...rest });
const M = (p, e, x, y = 92, m = 40, rest = {}) => ({ p, e, x, y, m, ...rest });
const E = (em, x, y, m, rest = {}) => ({ em, x, y, m, ...rest });
const ANA = (x, y = 92, m = 26, rest = {}) => E('👧', x, y, m, rest);
const MATEI = (x, y = 92, m = 26, rest = {}) => E('🧒', x, y, m, rest);
// Radu, un băiețel din clasa pregătitoare căruia îi e frică de tunet
const RADU = (x, y = 92, m = 20, rest = {}) => E('👦', x, y, m, rest);
// Zvâc, frățiorul lui Zum: o scânteie mică
const ZVAC = (e, x, y = 70, m = 12, rest = {}) => Z(e, x, y, m, rest);
// Bunica Licărica, cea mai bătrână scânteie (o scânteie mare, cu ochelari: vezi OCHELARI)
const BUNICA = (e, x, y = 86, m = 30, rest = {}) => Z(e, x, y, m, rest);
// Ochelarii se scriu în `decor`, dar decorul stă în spatele personajelor: la export îi mutăm printre actori (la
// sfârșitul listei, ca indicii baloanelor să rămână aceiași), ca să stea pe fața bunicii.
const OCHELARI = (x, y = 86, m = 30) => ['👓', x + 0.5, y - m * 0.55 + m * 0.11, Math.round(m * 0.22)];
const cuOchelari = (p) => {
  if (p.grila) return { grila: p.grila.map(cuOchelari) };
  const och = (p.decor || []).filter((d) => d[0] === '👓');
  if (!och.length) return p;
  return { ...p, decor: p.decor.filter((d) => d[0] !== '👓'), actori: [...(p.actori || []), ...och.map(([em, x, y, m]) => E(em, x, y, m))] };
};
// Tunețel, norișorul de furtună
const TUN = (x, y = 56, m = 26, rest = {}) => E('⛈️', x, y, m, rest);
// Marea Scânteie, pe turnul cetății: slabă (⭐) sau aprinsă (🌟)
const STEA = (x = 50, y = 37, m = 13, rest = {}) => E('🌟', x, y, m, rest);
const STEA_SLABA = (x = 50, y = 37, m = 9, rest = {}) => E('⭐', x, y, m, rest);
const RADIO = (x, y, m = 7) => ['📻', x, y, m];

const EPISOADE = [
  {
    id: 'kf5-01', nr: 1, icon: '✉️', titlu: 'Mesajul de pe cer',
    panouri: [
      { loc: 'oras-noapte', actori: [KE('curios', 22, 94, 40), Z('mirat', 74, 60, 14, { a: 'pluteste' }), E('✨', 52, 52, 8, { a: 'pluteste' })], efect: 'scantei', centru: [52, 30],
        caseta: 'Furtuna de litere s-a liniștit. Dar sus, pe cer, a rămas un mesaj scris cu lumină.',
        baloane: [{ a: 2, t: 'Zum, vino acasă! Marea Scânteie se stinge! Avem nevoie de ajutor!', fel: 'striga', dy: -4 }] },
      { grila: [
        { loc: 'oras-noapte', actori: [Z('speriat', 50, 74, 30, { a: 'tremura' })], zoom: true, caseta: 'Zum recunoaște scrisul.',
          baloane: [{ a: 0, t: 'Sunt literele de lumină ale bunicii mele!', fel: 'striga' }] },
        { loc: 'oras-noapte', actori: [KE('ganditor', 30, 94, 46), Z('trist', 70, 66, 16)],
          baloane: [{ a: 0, t: 'Marea Scânteie? Ce este asta, Zum?' }, { a: 1, t: 'Inima cetății mele. Din ea se nasc toate scânteile.' }] },
        { loc: 'cer-noapte', actori: [Z('trist', 50, 80, 34)], decor: [['☁️', 24, 70, 14], ['☁️', 78, 64, 12]],
          baloane: [{ a: 0, t: 'Dacă se stinge, cetatea mea rămâne în întuneric…', fel: 'gand' }], text: 'Zum nu a mai fost acasă de foarte mult timp.' },
      ] },
      { grila: [
        { loc: 'laborator', actori: [M('labo', 'ganditor', 70, 92, 42), ANA(22), MATEI(40)], caseta: 'A doua zi, la laboratorul lui Labo.',
          baloane: [{ a: 0, t: 'Cetatea scânteilor stă deasupra norilor de furtună.' }] },
        { loc: 'laborator', actori: [M('labo', 'curios', 30, 92, 42), MATEI(72, 92, 28)], decor: [['⛈️', 52, 40, 14]],
          baloane: [{ a: 0, t: 'Un nor de furtună poate fi înalt de peste zece kilometri!' }, { a: 1, t: 'Mai înalt decât orice munte!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'laborator', actori: [ANA(50, 92, 30)], decor: [['📜', 30, 80, 14]], caseta: 'Ana a copiat tot mesajul.',
          baloane: [{ a: 0, t: 'La sfârșit scrie: „Zburați spre N…D, după steaua care nu se mișcă.”' }] },
        { loc: 'laborator', actori: [MATEI(50, 92, 30)],
          baloane: [{ a: 0, t: 'N, două litere șterse, apoi D… Nord!', fel: 'gand' }], text: 'Matei completează cuvântul șters.' },
        { loc: 'cer-noapte', actori: [M('globi', 'bravo', 30, 96, 44)], decor: [['🧭', 52, 92, 12], ['⭐', 76, 30, 10]],
          baloane: [{ a: 0, t: 'Steaua care nu se mișcă este Steaua Polară. Ea arată mereu nordul.', dx: 14 }] },
        { loc: 'laborator', actori: [KE('bravo', 50, 94, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 30],
          caseta: 'Kooli a aflat ceva nou. Puterea lui sclipește!' },
      ] },
      { grila: [
        { loc: 'laborator', actori: [M('labo', 'salut', 28, 92, 42), ANA(60), MATEI(80)], decor: [RADIO(52, 70), RADIO(72, 70)],
          baloane: [{ a: 0, t: 'Voi doi rămâneți la stația de comandă. Vorbim prin radio.' }, { a: 2, t: 'Echipa de la sol, gata!', fel: 'striga', dy: -6 }] },
        { loc: 'oras', actori: [KE('curios', 26, 94, 44), B('fericit', 68, 70, 30, { a: 'intra-dr' })],
          baloane: [{ a: 1, t: 'Vin și eu! Doar sunt nor. Cunosc drumul printre nori!' }] },
        { loc: 'oras', actori: [KE('fericit', 30, 94, 44), Z('fericit', 66, 60, 16, { a: 'sare' })],
          baloane: [{ a: 1, t: 'Mulțumesc, prieteni! Plecăm diseară, după Steaua Polară.' }] },
      ] },
      { loc: 'cer-noapte', actori: [B('fericit', 40, 72, 30, { a: 'zboara' }), KE('fericit', 66, 62, 32, { a: 'zboara' }), Z('fericit', 82, 46, 10, { a: 'pluteste' })], efect: 'viteza', decor: [['⭐', 90, 16, 8]],
        caseta: 'În aceeași noapte…', text: 'Kooli, Zum și Bombănel zboară spre nord, spre steaua care nu se mișcă.' },
      { grila: [
        { loc: 'furtuna', actori: [KE('curios', 30, 64, 28, { a: 'pluteste' }), B('mirat', 66, 60, 26)], efect: 'fulger', sunet: 'BUBUUM!', sunetPoz: [70, 24],
          caseta: 'Dar după o oră de zbor…' },
        { loc: 'furtuna', actori: [KE('curios', 50, 92, 34, { a: 'tremura' })], efect: 'fulger ploaie', zguduie: true, decor: [['🌩️', 16, 66, 36], ['🌩️', 50, 58, 42], ['🌩️', 84, 66, 36]],
          baloane: [{ a: 0, t: 'Un zid de nori de furtună! Cum trecem prin el?', fel: 'striga' }], text: 'Un zid uriaș de nori le taie drumul.' },
      ] },
    ],
  },
  {
    id: 'kf5-02', nr: 2, icon: '⛈️', titlu: 'Prin Furtuna cea Mare',
    panouri: [
      { loc: 'furtuna', actori: [KE('curios', 30, 76, 32, { a: 'pluteste' }), Z('speriat', 48, 56, 10, { a: 'tremura' }), B('mirat', 72, 72, 30)], efect: 'fulger ploaie', sunet: 'BUM!', sunetPoz: [50, 18],
        caseta: 'Zidul de nori bubuie și sclipește.', baloane: [{ a: 2, t: 'Nu intrăm acolo! Fulgerele sunt periculoase.' }] },
      { grila: [
        { loc: 'furtuna', actori: [KE('ganditor', 50, 92, 46)], baloane: [{ a: 0, t: 'Și dacă zbor foarte, foarte repede?' }] },
        { loc: 'furtuna', actori: [Z('mirat', 50, 82, 34, { a: 'sare' })], baloane: [{ a: 0, t: 'Repede, dar cu grijă! Ai uitat?', fel: 'striga' }] },
        { loc: 'furtuna', actori: [B('fericit', 50, 82, 46)], baloane: [{ a: 0, t: 'Căutăm o fereastră. Un loc liniștit, fără fulgere.' }], text: 'Bombănel știe că orice furtună are și locuri mai liniștite.' },
      ] },
      { grila: [
        { loc: 'furtuna', actori: [KE('trist', 36, 74, 34, { slab: true, a: 'pluteste' }), B('trist', 72, 68, 26)], efect: 'ploaie viteza', caseta: 'Caută o oră întreagă. Vântul suflă din toate părțile.',
          baloane: [{ a: 0, t: 'Puterea mea obosește…', fel: 'gand', dx: 6 }] },
        { loc: 'furtuna', actori: [KE('curios', 50, 90, 46, { slab: true })], efect: 'ploaie', decor: [RADIO(66, 66, 9)],
          baloane: [{ a: 0, t: 'Echipa de la sol, mă auziți? Am nevoie de ajutor!' }] },
      ] },
      { grila: [
        { loc: 'biblioteca', actori: [M('bipo', 'salut', 26, 92, 40), ANA(56), MATEI(76)], decor: [['📘', 40, 70, 9]], caseta: 'Jos, în bibliotecă.',
          baloane: [{ a: 0, t: 'Iată cartea despre fulgere!', dy: 2 }] },
        { loc: 'biblioteca', actori: [ANA(50, 92, 30)], decor: [['📘', 64, 74, 10], RADIO(30, 72)],
          baloane: [{ a: 0, t: 'În nor, picăturile și bucățile de gheață se lovesc și se freacă.' }] },
        { loc: 'biblioteca', actori: [MATEI(42, 92, 30), E('🎈', 58, 54, 12, { a: 'leagana' })], efect: 'scantei', centru: [44, 40],
          baloane: [{ a: 0, t: 'Ca balonul frecat de păr! Uite, părul meu se ridică!', dx: 8 }] },
        { loc: 'biblioteca', actori: [ANA(36, 92, 28), MATEI(64, 92, 28)],
          baloane: [{ a: 0, t: 'Așa se adună electricitatea în nor.' }, { a: 1, t: 'Iar când e prea multă… fulgerul!', dy: 8 }] },
      ] },
      { grila: [
        { loc: 'furtuna', actori: [KE('bravo', 50, 92, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [80, 26],
          caseta: 'Kooli a aflat ceva nou.', baloane: [{ a: 0, t: 'Mulțumesc! Sunt din nou plin de energie!', dx: -10 }] },
        { loc: 'furtuna', actori: [B('mirat', 34, 72, 34), KE('curios', 72, 86, 34)], decor: [['🌀', 66, 34, 14]],
          baloane: [{ a: 0, t: 'Uitați! Acolo vântul suflă în sus. Aceea e fereastra!', dx: 8 }] },
      ] },
      { grila: [
        { loc: 'cer-noapte', actori: [B('fericit', 42, 80, 30, { a: 'pluteste' }), KE('fericit', 64, 62, 30, { a: 'zboara' })], efect: 'viteza', caseta: 'Vântul care urcă îi ridică ușor, ca un lift.',
          baloane: [{ a: 0, t: 'Țineți-vă bine!', dy: 4 }] },
        { loc: 'nori', actori: [KE('fericit', 32, 84, 40), B('fericit', 70, 64, 30)], decor: [['🌅', 88, 40, 14]], caseta: 'Când răsare soarele, ies deasupra norilor.',
          baloane: [{ a: 0, t: 'Ce frumos! O mare de nori!', dy: 2 }] },
        { loc: 'nori', actori: [Z('fericit', 40, 70, 24, { a: 'sare' })], decor: [['🏰', 78, 82, 22]],
          baloane: [{ a: 0, t: 'Acolo! Cetatea scânteilor!', fel: 'striga' }] },
      ] },
      { loc: 'cetate-nori', actori: [STEA_SLABA(), KE('curios', 18, 94, 34), Z('trist', 82, 62, 12)], efect: 'gri',
        caseta: 'Dar cetatea nu mai strălucește.', text: 'Turnurile sunt cenușii. Marea Scânteie, sus pe turn, abia mai pâlpâie.' },
      { grila: [
        { loc: 'cetate-nori', actori: [Z('trist', 50, 74, 30)], efect: 'gri', baloane: [{ a: 0, t: 'Unde sunt toți? Bunico!', fel: 'striga' }] },
        { loc: 'cetate-nori', actori: [ZVAC('mirat', 50, 70, 30, { a: 'apare' })], efect: 'gri', zoom: true, caseta: 'Deodată, ceva mic le iese în cale.',
          baloane: [{ a: 0, t: 'Stați pe loc! Cine sunteți voi?', fel: 'striga' }] },
      ] },
    ],
  },
  {
    id: 'kf5-03', nr: 3, icon: '🌉', titlu: 'Podul de lumină',
    panouri: [
      { loc: 'cetate-nori', actori: [Z('fericit', 36, 62, 22, { a: 'sare' }), ZVAC('fericit', 62, 60, 14, { a: 'sare' }), KE('fericit', 84, 94, 34)], efect: 'gri inimi', centru: [48, 30],
        caseta: 'Scânteia cea mică este Zvâc, frățiorul lui Zum.', baloane: [{ a: 1, t: 'Zum! Te-ai întors!', fel: 'striga' }] },
      { grila: [
        { loc: 'cetate-nori', actori: [ZVAC('mirat', 34, 64, 16, { a: 'pluteste' }), KE('curios', 70, 94, 46)], efect: 'gri',
          baloane: [{ a: 0, t: 'Tu ești Kooli Fulger? Bunica a zis că vei veni!' }] },
        { loc: 'cetate-nori', actori: [BUNICA('fericit', 60, 88, 36), Z('fericit', 26, 62, 14)], efect: 'gri', decor: [OCHELARI(60, 88, 36)],
          caseta: 'În turnul cel mare îi așteaptă Bunica Licărica.', baloane: [{ a: 0, t: 'Bine ai venit acasă, Zum. Și tu, Kooli.', dx: 6 }] },
        { loc: 'cetate-nori', actori: [STEA_SLABA(50, 40, 14, { a: 'pluteste' })], efect: 'gri', zoom: true,
          text: 'Marea Scânteie dă lumină și căldură întregii cetăți. Dar acum e slabă.' },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [BUNICA('trist', 50, 88, 40)], efect: 'gri', decor: [OCHELARI(50, 88, 40)],
          baloane: [{ a: 0, t: 'De multe zile, nicio scânteie nouă nu a mai urcat din furtună.' }] },
        { loc: 'cetate-nori', actori: [KE('ganditor', 34, 94, 46), BUNICA('trist', 74, 86, 30)], efect: 'gri', decor: [OCHELARI(74, 86, 30)],
          baloane: [{ a: 0, t: 'De aceea sunt stinse luminile?' }, { a: 1, t: 'Da. Păstrăm puterea pentru ce e mai important.', dy: 10 }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [ZVAC('speriat', 50, 76, 26, { a: 'tremura' })], efect: 'gri', baloane: [{ a: 0, t: 'Bunico! Podul de lumină s-a stins!', fel: 'striga' }] },
        { loc: 'nori', actori: [ZVAC('trist', 82, 60, 8), ZVAC('trist', 90, 64, 8), KE('curios', 18, 94, 36)], decor: [['🌉', 50, 82, 26], ['🏫', 88, 78, 14]],
          caseta: 'Scânteiuțele de la școală au rămas pe insula de nori din față.' },
        { loc: 'nori', actori: [KE('ganditor', 30, 92, 44), Z('mirat', 68, 60, 16)], decor: [['🌉', 82, 84, 18]],
          baloane: [{ a: 0, t: 'Le aduc eu, în zbor!' }, { a: 1, t: 'Sunt prea multe. Mai bine reparăm podul!', dy: 6 }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [KE('curios', 30, 92, 44)], decor: [['🌉', 70, 84, 30], ['❓', 74, 58, 8]], caseta: 'Kooli se uită de aproape.',
          baloane: [{ a: 0, t: 'O bucată din pod lipsește. Lumina nu mai are pe unde să treacă.', dx: 16, dy: 6 }] },
        { loc: 'laborator', actori: [MATEI(40, 92, 30)], decor: [RADIO(58, 70), ['💡', 76, 56, 10], ['🔋', 76, 86, 10]],
          baloane: [{ a: 0, t: 'Este ca un circuit electric! Dacă e întrerupt, curentul nu trece.', dx: 8 }] },
        { loc: 'laborator', actori: [ANA(40, 92, 30)], decor: [RADIO(58, 70), ['🥄', 74, 70, 8], ['🪵', 82, 86, 9]],
          baloane: [{ a: 0, t: 'Îl închidem cu ceva de metal. Metalul conduce curentul. Lemnul și plasticul, nu.', dx: 8 }] },
        { loc: 'laborator', actori: [M('labo', 'ganditor', 50, 92, 44)], decor: [['🔌', 80, 80, 10], ['🚫', 80, 84, 16]],
          baloane: [{ a: 0, t: 'Atenție! Acasă nu umblați niciodată la prize sau la fire!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [ZVAC('mirat', 40, 66, 20), E('🔔', 64, 72, 12, { a: 'leagana' })],
          baloane: [{ a: 0, t: 'Clopoțelul meu e din aramă. Arama e un metal!' }] },
        { loc: 'nori', actori: [KE('bravo', 30, 92, 40), E('🔔', 62, 76, 10)], decor: [['🌉', 66, 84, 30]], efect: 'lumina scantei', centru: [62, 66], sunet: 'CLING!', sunetPoz: [82, 26],
          caseta: 'Circuitul se închide. Podul se aprinde!' },
        { loc: 'nori', actori: [ZVAC('fericit', 30, 70, 12, { a: 'sare' }), ZVAC('fericit', 50, 64, 10, { a: 'sare' }), KE('fericit', 76, 92, 40)], decor: [['🌉', 40, 86, 18]], efect: 'inimi', centru: [40, 40],
          baloane: [{ a: 2, t: 'Bravo, Zvâc! Ai dat jucăria ta preferată.' }], text: 'Scânteiuțele trec podul și se întorc acasă.' },
      ] },
      { loc: 'cetate-nori', actori: [STEA_SLABA(), BUNICA('trist', 74, 88, 30), KE('ganditor', 22, 94, 36)], efect: 'gri', decor: [OCHELARI(74, 88, 30)], caseta: 'Seara, în turn.',
        baloane: [{ a: 1, t: 'Furtuna de sub noi tace. Norii nu mai tună. Nu știm de ce.', dx: -6 }] },
      { grila: [
        { loc: 'cetate-nori', actori: [ZVAC('mirat', 50, 74, 26, { a: 'sare' })], efect: 'gri', baloane: [{ a: 0, t: 'Eu știu ceva!', fel: 'striga' }] },
        { loc: 'cetate-nori', actori: [ZVAC('mirat', 50, 74, 30)], efect: 'gri', zoom: true,
          baloane: [{ a: 0, t: 'Am văzut un norișor de furtună care le spune tuturor norilor: „Șșșt!”' }], text: 'Cine este norișorul cel misterios?' },
      ] },
    ],
  },
  {
    id: 'kf5-04', nr: 4, icon: '💧', titlu: 'Norii care tac',
    panouri: [
      { loc: 'nori', efect: 'gri', actori: [KE('curios', 24, 92, 38), Z('mirat', 44, 62, 10), B('mirat', 74, 64, 30)], decor: [['☁️', 50, 40, 12], ['☁️', 86, 30, 10]],
        caseta: 'A doua zi, prietenii coboară printre norii Furtunii celei Mari.', baloane: [{ a: 2, t: 'Ciudat. Norii nu tună. Doar șoptesc.' }] },
      { grila: [
        { loc: 'nori', efect: 'gri', actori: [KE('curios', 28, 92, 42), E('☁️', 70, 70, 40, { a: 'pluteste' })],
          baloane: [{ a: 0, t: 'Bună ziua, domnule Nor! De ce nu mai tunați?', dx: 10 }] },
        { loc: 'nori', efect: 'gri', actori: [E('☁️', 50, 82, 50, { a: 'pluteste' })], zoom: true,
          baloane: [{ a: 0, t: 'Șșșt! Am promis să fim liniștiți. Ținem ploaia în noi.' }] },
        { loc: 'nori', efect: 'gri', actori: [KE('ganditor', 50, 92, 46)], baloane: [{ a: 0, t: 'Țin ploaia în ei? Dar de ce? Și cui au promis?', fel: 'gand' }] },
      ] },
      { grila: [
        { loc: 'gradina', actori: [M('penso', 'trist', 60, 92, 42)], decor: [['🥀', 24, 90, 12], ['🥀', 38, 92, 10], ['☀️', 88, 24, 14]],
          caseta: 'Între timp, jos, în oraș, nu a mai plouat de trei săptămâni.', baloane: [{ a: 0, t: 'Florile mele se ofilesc…', dx: 6 }] },
        { loc: 'scoala', actori: [M('cifo', 'salut', 26, 92, 42), ANA(62), MATEI(80)],
          baloane: [{ a: 0, t: 'Astăzi învățăm circuitul apei în natură.', dx: 8 }] },
        { loc: 'scoala', actori: [ANA(30, 92, 30)], decor: [['☀️', 58, 40, 10], ['💧', 70, 80, 7], ['⬆️', 70, 64, 7]],
          baloane: [{ a: 0, t: 'Soarele încălzește apa. Apa se face vapori și urcă.', dx: 12 }] },
        { loc: 'scoala', actori: [MATEI(30, 92, 30)], decor: [['❄️', 60, 40, 8], ['☁️', 74, 46, 12]],
          baloane: [{ a: 0, t: 'Sus e frig. Vaporii se fac picături mici. Așa se nasc norii!', dx: 12 }] },
      ] },
      { grila: [
        { loc: 'scoala', actori: [M('cifo', 'bravo', 40, 92, 44)], decor: [['🌧️', 74, 44, 14]],
          baloane: [{ a: 0, t: 'Picăturile se unesc, se îngreunează și cad. Ploaie! Apoi totul se repetă.', dx: 8 }] },
        { loc: 'laborator', actori: [ANA(40, 92, 30)], decor: [RADIO(58, 70, 9)],
          baloane: [{ a: 0, t: 'Kooli, norii trebuie să plouă! Altfel apa nu se mai întoarce pe pământ.', dx: 10 }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [KE('bravo', 50, 92, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [82, 26],
          caseta: 'Kooli a aflat ceva nou.', baloane: [{ a: 0, t: 'Circuitul apei! Apa face mereu înconjurul lumii.', dx: -12 }] },
        { loc: 'nori', actori: [B('fericit', 50, 80, 46, { a: 'sare' })], baloane: [{ a: 0, t: 'Eu nu am promis nimic nimănui. Eu pot ploua!', fel: 'striga' }] },
        { loc: 'gradina', actori: [B('fericit', 40, 40, 28, { a: 'pluteste' }), M('penso', 'fericit', 78, 92, 40)], efect: 'ploaie', decor: [['🌷', 24, 90, 10], ['🌻', 50, 92, 14]],
          caseta: 'Bombănel coboară și udă grădinile cu o ploaie blândă.', baloane: [{ a: 1, t: 'Mulțumesc, Bombănel!', dx: -8 }] },
      ] },
      { grila: [
        { loc: 'nori', efect: 'gri', actori: [KE('curios', 30, 92, 44), Z('mirat', 68, 62, 16)],
          baloane: [{ a: 1, t: 'Zvâc a zis că norișorul cel misterios stă în mijlocul furtunii.' }] },
        { loc: 'nori', actori: [TUN(66, 60, 20, { a: 'apare' })], efect: 'gri intuneric', centru: [66, 50], raza: 14, caseta: 'În mijlocul norilor, ceva se mișcă.' },
      ] },
      { loc: 'nori', efect: 'gri', actori: [TUN(50, 74, 44, { a: 'tremura' })], zoom: true,
        baloane: [{ a: 0, t: 'Șșșt! Nimeni nu mai tună! Niciodată!', fel: 'striga' }], text: 'Un norișor de furtună, mic și încruntat, îi privește de sus.' },
      { grila: [
        { loc: 'nori', actori: [TUN(70, 60, 26), KE('curios', 26, 80, 32, { a: 'pleaca-st' })], efect: 'gri viteza', sunet: 'FUUU!', sunetPoz: [50, 26],
          baloane: [{ a: 1, t: 'Stai! Vreau doar să vorbim!', fel: 'striga', dx: 10 }], text: 'Norișorul suflă un vânt puternic.' },
        { loc: 'nori', actori: [KE('curios', 50, 92, 40, { a: 'cade' })], sunet: 'PUF!', sunetPoz: [74, 30],
          text: 'Kooli aterizează într-un nor moale, ca o pernă. Cine era norișorul supărat?' },
      ] },
    ],
  },
  {
    id: 'kf5-05', nr: 5, icon: '🌩️', titlu: 'Secretul lui Tunețel',
    panouri: [
      { loc: 'nori', efect: 'gri', actori: [KE('ganditor', 24, 92, 38), Z('mirat', 46, 62, 10), B('fericit', 74, 62, 30, { a: 'intra-dr' })],
        caseta: 'Bombănel se întoarce de la ploaie.', baloane: [{ a: 2, t: 'Lasă-mă pe mine. Între nori ne înțelegem mai ușor.' }] },
      { grila: [
        { loc: 'nori', efect: 'gri', actori: [B('fericit', 30, 64, 30), TUN(72, 60, 22)],
          baloane: [{ a: 0, t: 'Bună. Sunt Bombănel. Și eu am fost cândva un nor supărat.', dx: 8 }] },
        { loc: 'nori', efect: 'gri', actori: [TUN(50, 76, 40, { a: 'tremura' })], baloane: [{ a: 0, t: 'Eu sunt Tunețel. Nu sunt supărat. Mi-e rușine.' }] },
        { loc: 'nori', efect: 'gri', actori: [KE('curios', 50, 92, 46)], baloane: [{ a: 0, t: 'Rușine? De ce, Tunețel?' }] },
      ] },
      { grila: [
        { loc: 'furtuna', actori: [TUN(50, 60, 30)], efect: 'fulger ploaie', sunet: 'BUM!', sunetPoz: [76, 24], caseta: 'Tunețel își amintește o noapte de demult.' },
        { loc: 'oras-noapte', actori: [TUN(76, 34, 18)], efect: 'intuneric', centru: [76, 24], raza: 10,
          caseta: 'Primul lui tunet a fost atât de tare, încât s-au stins toate luminile orașului.' },
        { loc: 'gradina-noapte', actori: [Z('speriat', 40, 86, 12, { a: 'cade' })], efect: 'ploaie', caseta: 'O scânteie mică a căzut atunci din norul lui.' },
        { loc: 'casa-noapte', actori: [RADU(50, 92, 26, { a: 'tremura' })], decor: [['💧', 56, 60, 5]],
          caseta: 'Iar un copil a plâns.', baloane: [{ a: 0, t: 'Mi-e frică de tunet!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'nori', efect: 'gri', actori: [TUN(50, 76, 40)], baloane: [{ a: 0, t: 'De atunci, i-am rugat pe toți norii să nu mai tune.' }] },
        { loc: 'nori', efect: 'gri', actori: [Z('mirat', 50, 80, 34)], zoom: true, baloane: [{ a: 0, t: 'Tunețel, eu sunt scânteia aceea! Am căzut din norul tău!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [Z('fericit', 50, 74, 30, { a: 'sare' })], efect: 'gri inimi', centru: [50, 30],
          baloane: [{ a: 0, t: 'Așa l-am cunoscut pe Kooli. A fost cea mai bună noapte!' }] },
        { loc: 'nori', efect: 'gri', actori: [TUN(36, 64, 26), Z('fericit', 72, 62, 14)], baloane: [{ a: 0, t: 'Adevărat? Nu ești supărată pe mine?', dx: 6 }, { a: 1, t: 'Deloc!', dy: 4 }] },
        { loc: 'nori', efect: 'gri', actori: [KE('ganditor', 50, 92, 46)], baloane: [{ a: 0, t: 'Totuși, de ce este tunetul atât de tare?', fel: 'gand' }] },
      ] },
      { grila: [
        { loc: 'laborator', actori: [MATEI(30, 92, 30), M('labo', 'curios', 70, 92, 42)], decor: [RADIO(48, 70)], caseta: 'La stația de comandă.',
          baloane: [{ a: 0, t: 'Fulgerul încălzește aerul foarte, foarte repede.', dy: 6 }] },
        { loc: 'laborator', actori: [M('labo', 'bravo', 50, 92, 44)],
          baloane: [{ a: 0, t: 'Aerul se umflă dintr-odată și face BUM. Tunetul este doar un sunet.' }] },
        { loc: 'laborator', actori: [ANA(50, 92, 30)], decor: [RADIO(68, 70)],
          baloane: [{ a: 0, t: 'Tunetul nu face rău nimănui. De fulger trebuie să ne ferim.' }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [KE('bravo', 50, 92, 50, { a: 'creste' })], efect: 'gri scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [82, 26],
          baloane: [{ a: 0, t: 'Am aflat ceva nou! Tunetul este vocea fulgerului.', dx: -12 }] },
        { loc: 'nori', efect: 'gri', actori: [TUN(50, 74, 40)],
          baloane: [{ a: 0, t: 'Copiii tot se sperie. Arătați-mi că nu se mai tem. Abia atunci voi tuna.' }] },
      ] },
      { loc: 'cetate-nori', actori: [STEA_SLABA(50, 37, 7, { a: 'tremura' }), BUNICA('trist', 74, 88, 30), Z('trist', 24, 66, 12)], efect: 'gri', decor: [OCHELARI(74, 88, 30)],
        caseta: 'În aceeași seară, în cetate.', baloane: [{ a: 1, t: 'Marea Scânteie mai are putere doar pentru șapte zile.', dx: -8 }],
        text: 'Vor reuși prietenii la timp?' },
    ],
  },
  {
    id: 'kf5-06', nr: 6, icon: '📏', titlu: 'Jocul fulgerului',
    panouri: [
      { loc: 'scoala', actori: [KE('fericit', 50, 94, 46), ANA(20), MATEI(80)], caseta: 'Kooli și Zum coboară în Orașul Isteț.',
        baloane: [{ a: 0, t: 'Trebuie să-i arătăm lui Tunețel că nu ne mai e frică!' }] },
      { grila: [
        { loc: 'scoala', actori: [MATEI(50, 92, 30)], baloane: [{ a: 0, t: 'Dar unora tot le e frică. De exemplu, lui Radu.' }] },
        { loc: 'scoala', actori: [RADU(50, 92, 24, { a: 'tremura' })], decor: [['💧', 57, 56, 5]], caseta: 'Radu este în clasa pregătitoare.',
          baloane: [{ a: 0, t: 'Eu nu vreau furtuni! Tunetul e prea tare!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'scoala', actori: [ANA(36, 92, 30), RADU(64, 92, 22)], baloane: [{ a: 0, t: 'Știi un secret, Radu? Tunetul este doar un sunet.', dy: 2 }] },
        { loc: 'scoala', actori: [ANA(36, 92, 30), RADU(64, 92, 22)], baloane: [{ a: 0, t: 'Și avem reguli care ne țin în siguranță. Hai să le învățăm!' }] },
        { loc: 'scoala', actori: [M('cifo', 'salut', 24, 92, 44)], caseta: 'Domnul Cifo scrie regulile pe tablă.',
          baloane: [{ a: 0, t: 'Când e furtună, stăm în casă, departe de geamuri.', dx: 20, dy: 10 }] },
      ] },
      { grila: [
        { loc: 'parc', actori: [MATEI(70, 92, 28)], decor: [['🌳', 30, 90, 40], ['❌', 30, 56, 12]],
          baloane: [{ a: 0, t: 'Afară, nu stăm sub un copac înalt și singuratic.', dx: -6 }] },
        { loc: 'mare', actori: [ANA(30, 92, 28)], decor: [['❌', 66, 70, 10]],
          baloane: [{ a: 0, t: 'Ieșim repede din apă: din mare, din lac, din piscină.', dx: 12 }] },
        { loc: 'oras', actori: [M('labo', 'bravo', 30, 94, 40)], decor: [['⚡', 62, 34, 8]],
          baloane: [{ a: 0, t: 'Pe acoperișul școlii avem paratrăsnet. El duce fulgerul în pământ.', dx: 14, dy: 8 }] },
        { loc: 'scoala', actori: [RADU(34, 92, 24), M('cifo', 'fericit', 72, 92, 40)],
          baloane: [{ a: 0, t: 'Deci în casă sunt în siguranță?', dy: 2 }, { a: 1, t: 'Exact!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'scoala', actori: [M('cifo', 'curios', 26, 92, 44)], decor: [['⚡', 50, 46, 8], ['⏱️', 62, 46, 8]],
          baloane: [{ a: 0, t: 'Acum, jocul fulgerului! Când vedeți fulgerul, numărați secundele până la tunet.', dx: 26, dy: 4 }] },
        { loc: 'scoala', actori: [MATEI(30, 92, 30)], decor: [['💡', 60, 50, 8], ['🔊', 76, 50, 8]],
          baloane: [{ a: 0, t: 'Lumina ajunge mai repede decât sunetul. De aceea vedem fulgerul întâi.', dx: 16 }] },
        { loc: 'scoala', actori: [M('cifo', 'bravo', 30, 92, 44)],
          baloane: [{ a: 0, t: 'Nouă secunde împărțit la trei fac trei.', dx: 20, dy: 6 }], text: 'Atunci furtuna este la trei kilometri depărtare.' },
      ] },
      { grila: [
        { loc: 'scoala', actori: [KE('bravo', 50, 94, 50, { a: 'creste' })], efect: 'scantei lumina', centru: [50, 40], sunet: 'ZING!', sunetPoz: [82, 26],
          caseta: 'Kooli a aflat ceva nou. Și îi vine un gând-fulger!', baloane: [{ a: 0, t: 'Îi scriem lui Tunețel o scrisoare uriașă!', dx: -12, dy: 6 }] },
        { loc: 'parc', actori: [ANA(30, 92, 26), RADU(50, 92, 20), MATEI(70, 92, 26)], decor: [['🖍️', 40, 94, 6], ['🖍️', 62, 94, 6]],
          caseta: 'Toți copiii scriu cu cretă pe terenul de sport.' },
      ] },
      { loc: 'cer', actori: [TUN(70, 56, 30, { a: 'pluteste' }), E('🖍️', 26, 90, 8)],
        caseta: 'Sus, Tunețel citește scrisoarea.', baloane: [{ a: 0, t: '„Tunețel, nu ne e frică! Te așteptăm!”', fel: 'gand', dx: -14 }] },
      { grila: [
        { loc: 'cer', actori: [TUN(50, 74, 40)], baloane: [{ a: 0, t: 'Bine. Mâine încerc un tunet mic. Unul singur.' }] },
        { loc: 'casa-noapte', actori: [RADU(50, 92, 26, { a: 'tremura' })], sunet: 'BRRRUM…', sunetPoz: [66, 24],
          text: 'A doua zi, cerul se întunecă. Va fi Radu curajos?' },
      ] },
    ],
  },
  {
    id: 'kf5-07', nr: 7, icon: '🌧️', titlu: 'Primul tunet',
    panouri: [
      { loc: 'casa', actori: [ANA(30, 92, 28), RADU(52, 92, 22)], decor: [['📏', 84, 90, 8]],
        caseta: 'Toți copiii sunt în case, departe de geamuri.', baloane: [{ a: 0, t: 'Gata, Radu? Ne jucăm jocul fulgerului.', dx: 8 }] },
      { grila: [
        { loc: 'furtuna', actori: [], efect: 'fulger', caseta: 'Afară sclipește un fulger!' },
        { loc: 'casa', actori: [RADU(50, 92, 30)], baloane: [{ a: 0, t: 'Unu… doi… trei… patru… cinci… șase…' }] },
      ] },
      { grila: [
        { loc: 'furtuna', actori: [TUN(50, 60, 30, { a: 'tremura' })], zguduie: true, sunet: 'BUUUM!', sunetPoz: [72, 30], caseta: 'Tunetul răsună peste oraș.' },
        { loc: 'casa', actori: [RADU(36, 92, 26), ANA(70, 92, 28)],
          baloane: [{ a: 0, t: 'Șase împărțit la trei fac doi! Furtuna e la doi kilometri!', fel: 'striga', dx: 10 }, { a: 1, t: 'Bravo, Radu!', dy: 14 }] },
      ] },
      { grila: [
        { loc: 'casa', actori: [RADU(50, 92, 30, { a: 'sare' })], efect: 'inimi', centru: [50, 30],
          baloane: [{ a: 0, t: 'Nu mi-e frică! Tunetul e doar vocea fulgerului!', fel: 'striga' }] },
        { loc: 'cer', actori: [TUN(36, 70, 30)], decor: [['💛', 58, 40, 8]], caseta: 'Sus, Tunețel aude copiii râzând.',
          baloane: [{ a: 0, t: 'Nu plânge nimeni? Nimeni?', dx: 10 }] },
        { loc: 'cer', actori: [TUN(30, 66, 26), B('fericit', 70, 66, 30)],
          baloane: [{ a: 1, t: 'Vezi? Te așteaptă. Și tu ești parte din natură.', dx: -6 }] },
      ] },
      { loc: 'furtuna', actori: [TUN(20, 40, 18, { a: 'pluteste' }), TUN(50, 30, 24), TUN(80, 42, 18, { a: 'pluteste' })], efect: 'fulger ploaie', sunet: 'BUBUBUM!', sunetPoz: [50, 70],
        caseta: 'Norii se trezesc unul câte unul. Furtuna cea Mare dansează din nou!', text: 'Ploaia udă câmpurile și grădinile. Circuitul apei pornește iar.' },
      { grila: [
        { loc: 'parc-ploaie', actori: [M('globi', 'fericit', 30, 92, 40)], decor: [['🌳', 30, 70, 40]], caseta: 'Dar în parc, Globi s-a adăpostit sub un copac înalt.',
          baloane: [{ a: 0, t: 'Aici nu mă plouă!', dx: 22, dy: 12 }] },
        { loc: 'parc-ploaie', actori: [KE('curios', 60, 70, 36, { a: 'fulger' }), M('globi', 'curios', 22, 92, 36)],
          baloane: [{ a: 0, t: 'Globi, nu sub copac! Repede, în clădirea școlii!', fel: 'striga' }] },
        { loc: 'scoala', actori: [M('globi', 'fericit', 34, 92, 40), KE('fericit', 70, 94, 40)],
          baloane: [{ a: 0, t: 'Mulțumesc, Kooli! Uitasem regula.', dx: 6 }], text: 'În clădire, Globi este în siguranță.' },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA_SLABA(), ZVAC('fericit', 26, 70, 16, { a: 'sare' })], efect: 'scantei', centru: [50, 50], caseta: 'Din furtună, scântei noi urcă spre cetate.',
          baloane: [{ a: 1, t: 'Vin scânteile! Vin!', fel: 'striga', dy: 4 }] },
        { loc: 'cetate-nori', actori: [STEA(50, 37, 14, { a: 'creste' }), BUNICA('fericit', 76, 88, 30)], efect: 'lumina', centru: [50, 30], decor: [OCHELARI(76, 88, 30)],
          baloane: [{ a: 1, t: 'Marea Scânteie se încălzește!', dx: -6 }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA_SLABA(50, 37, 8)], efect: 'gri', sunet: 'FSSS…', sunetPoz: [70, 26], caseta: 'Dar după o clipă…' },
        { loc: 'cetate-nori', actori: [BUNICA('trist', 50, 88, 40)], efect: 'gri', decor: [OCHELARI(50, 88, 40)],
          baloane: [{ a: 0, t: 'Nu ajunge. A stat prea mult fără scântei noi.' }] },
        { loc: 'cetate-nori', actori: [BUNICA('trist', 72, 88, 30), KE('ganditor', 28, 94, 44)], efect: 'gri', decor: [OCHELARI(72, 88, 30)],
          baloane: [{ a: 0, t: 'Ca să se aprindă, are nevoie de o putere mare de fulger.', dx: -6 }, { a: 1, t: 'O putere de fulger…', fel: 'gand', dy: 18 }] },
      ] },
    ],
  },
  {
    id: 'kf5-08', nr: 8, icon: '🤝', titlu: 'Trei sferturi',
    panouri: [
      { loc: 'nori', actori: [B('fericit', 50, 72, 34, { a: 'zboara' }), ANA(42, 46, 14), MATEI(56, 46, 14), M('labo', 'salut', 82, 88, 30, { a: 'zboara' })], decor: [['☀️', 12, 24, 14]],
        caseta: 'După furtună, cerul e senin.', text: 'Bombănel îi aduce în cetate pe Ana, pe Matei și pe Labo, cu centurile puse.' },
      { grila: [
        { loc: 'cetate-nori', actori: [Z('fericit', 30, 62, 16, { a: 'sare' }), ANA(70)], efect: 'gri',
          baloane: [{ a: 0, t: 'Bine ați venit în cetatea scânteilor!', dx: 8 }] },
        { loc: 'cetate-nori', actori: [MATEI(30), ZVAC('mirat', 68, 62, 14)], efect: 'gri',
          baloane: [{ a: 1, t: 'Voi sunteți echipa de la sol? Ce mari sunteți!', dx: -8 }] },
        { loc: 'cetate-nori', actori: [M('labo', 'ganditor', 30, 92, 42), BUNICA('mirat', 72, 86, 30)], efect: 'gri', decor: [OCHELARI(72, 86, 30)],
          baloane: [{ a: 0, t: 'Marea Scânteie e ca o baterie uriașă. Trebuie reîncărcată.', dx: 8 }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [KE('ganditor', 50, 94, 50)], efect: 'gri', baloane: [{ a: 0, t: 'Singur nu pot. Dar împreună, poate reușim.' }] },
        { loc: 'cetate-nori', actori: [BUNICA('fericit', 50, 86, 40)], efect: 'gri', decor: [OCHELARI(50, 86, 40)], caseta: 'Prietenii fac un plan.',
          baloane: [{ a: 0, t: 'Fiecare va aduce o parte din putere.', dx: 14 }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [TUN(34, 64, 26), B('fericit', 72, 66, 28)], caseta: 'Prima parte: Tunețel și norii trimit scântei din furtună.',
          baloane: [{ a: 0, t: 'Tunăm cât putem de frumos!', dy: 6 }] },
        { loc: 'cetate-nori', actori: [ZVAC('fericit', 30, 84, 12), ZVAC('fericit', 50, 84, 12), ZVAC('fericit', 70, 84, 12)], efect: 'gri',
          caseta: 'A doua parte: toate scânteile cetății se țin de mână.', baloane: [{ a: 1, t: 'Ca într-un circuit închis!', fel: 'striga', dy: 4 }] },
        { loc: 'nori', actori: [ANA(36, 92, 28), MATEI(64, 92, 28)], decor: [['🪞', 46, 70, 10], ['🪞', 54, 70, 10], ['☀️', 88, 20, 12]],
          caseta: 'A treia parte: Ana și Matei prind lumina soarelui în oglinzi.', baloane: [{ a: 0, t: 'Lumina se reflectă și o trimitem spre Scânteie!', dy: 8 }] },
        { loc: 'nori', actori: [MATEI(50, 92, 32)], baloane: [{ a: 0, t: 'Un sfert, plus un sfert, plus un sfert… fac trei sferturi.', fel: 'gand' }] },
      ] },
      { grila: [
        { loc: 'nori', actori: [MATEI(50, 92, 32, { a: 'sare' })], baloane: [{ a: 0, t: 'Stați! Ne lipsește un sfert!', fel: 'striga' }] },
        { loc: 'cetate-nori', actori: [BUNICA('mirat', 50, 86, 40)], efect: 'gri', decor: [OCHELARI(50, 86, 40)],
          baloane: [{ a: 0, t: 'Să încercăm. Poate ajunge și așa.' }] },
      ] },
      { loc: 'cetate-nori', actori: [STEA(50, 37, 16, { a: 'creste' }), TUN(14, 40, 16), ZVAC('fericit', 30, 80, 10), ZVAC('fericit', 70, 80, 10), KE('bravo', 86, 92, 30)], efect: 'lumina scantei', centru: [50, 30], zguduie: true, sunet: 'ZZZAP!', sunetPoz: [76, 20],
        caseta: 'Unu, doi, trei: acum!', text: 'Toată lumea dă tot ce poate. Marea Scânteie se aprinde…' },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA_SLABA(50, 37, 10), ZVAC('trist', 26, 70, 16)], efect: 'gri', sunet: 'FSSS…', sunetPoz: [74, 26], caseta: '…dar numai trei sferturi din ea.',
          baloane: [{ a: 1, t: 'Nu! Iar se stinge!', fel: 'striga', dy: 6 }] },
        { loc: 'cetate-nori', actori: [ANA(30), MATEI(50), K('trist', 76, 94, 40, { erou: true })], efect: 'gri',
          baloane: [{ a: 0, t: 'Am fost atât de aproape!', dx: 6 }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [BUNICA('trist', 70, 86, 32), KE('curios', 28, 94, 44)], efect: 'gri', decor: [OCHELARI(70, 86, 32)], caseta: 'Bunica Licărica îl cheamă pe Kooli deoparte.',
          baloane: [{ a: 0, t: 'Ultimul sfert poate veni doar dintr-o putere de fulger întreagă.', dx: -6, dy: 10 }] },
        { loc: 'cetate-nori', actori: [BUNICA('trist', 50, 86, 40)], efect: 'gri', decor: [OCHELARI(50, 86, 40)], zoom: true,
          baloane: [{ a: 0, t: 'Puterea ta, Kooli. Dar dacă o dai, nu o mai primești înapoi.' }] },
        { loc: 'cetate-nori', actori: [KE('trist', 50, 94, 50)], efect: 'gri', zoom: true,
          baloane: [{ a: 0, t: 'Să nu mai fiu… Kooli Fulger?', fel: 'gand' }], text: 'Ce va alege Kooli?' },
      ] },
    ],
  },
  {
    id: 'kf5-09', nr: 9, icon: '💛', titlu: 'Alegerea lui Kooli',
    panouri: [
      { loc: 'cer-noapte', actori: [KE('ganditor', 50, 96, 44)], decor: [['🏰', 84, 100, 30], ['☁️', 14, 98, 20]],
        caseta: 'Noaptea, în cetate. Kooli nu poate dormi.', baloane: [{ a: 0, t: 'Dacă dau puterea, cine va mai ajuta orașul?', fel: 'gand' }] },
      { grila: [
        { loc: 'piata', actori: [B('fericit', 50, 86, 24)], efect: 'curcubeu', caseta: 'Își amintește de curcubeul lui Bombănel…' },
        { loc: 'oras', actori: [U('fericit', 50, 92, 40), E('🖌️', 64, 70, 10)], caseta: '…de Umbrel, care a dat înapoi culorile…' },
        { loc: 'turn', actori: [E('🐭', 40, 92, 18), E('⚙️', 60, 70, 12, { a: 'rotire' })], caseta: '…de Tic-Tac și rotița de aur…' },
        { loc: 'biblioteca', actori: [E('🌪️', 50, 90, 34, { a: 'leagana' })], decor: [['📖', 76, 86, 10]], caseta: '…și de Încurcă-Lume, care a învățat să citească.' },
      ] },
      { grila: [
        { loc: 'cer-noapte', actori: [Z('trist', 50, 76, 30)], baloane: [{ a: 0, t: 'Kooli, eu ți-am dat puterea. Orice alegi, rămân prietena ta.' }] },
        { loc: 'cer-noapte', actori: [KE('ganditor', 50, 96, 50)], baloane: [{ a: 0, t: 'Zum, fără putere, mai sunt eu un erou?' }] },
        { loc: 'cer-noapte', actori: [ANA(30, 94, 28), MATEI(64, 94, 28)], caseta: 'Ana și Matei nici ei nu dorm.',
          baloane: [{ a: 1, t: 'Nu viteza te-a făcut erou. Ci inima ta.', dx: 4 }] },
      ] },
      { grila: [
        { loc: 'cer-noapte', actori: [ANA(50, 94, 32)], baloane: [{ a: 0, t: 'Și ideile tale. Și faptul că nu ai lăsat pe nimeni singur.' }] },
        { loc: 'cer-noapte', actori: [KE('fericit', 50, 96, 50)], zoom: true, caseta: 'Kooli își amintește promisiunea din prima zi.',
          baloane: [{ a: 0, t: 'Puterea este doar pentru a ajuta.', dx: 14 }] },
      ] },
      { loc: 'cetate-nori', actori: [STEA_SLABA(), KE('bravo', 22, 94, 36), BUNICA('fericit', 80, 88, 26), ZVAC('mirat', 62, 70, 10)], efect: 'gri', decor: [OCHELARI(80, 88, 26)],
        caseta: 'Dimineața, toată cetatea se adună lângă turn.', baloane: [{ a: 1, t: 'Sunt gata! Îmi dau puterea Marii Scântei!', fel: 'striga', dx: 6 }] },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA_SLABA(50, 37, 10), KE('bravo', 34, 50, 28, { a: 'zboara' })], efect: 'scantei', centru: [50, 30], sunet: 'ZZZ…', sunetPoz: [80, 60],
          caseta: 'Kooli zboară sus și atinge Marea Scânteie.' },
        { loc: 'cetate-nori', actori: [K('fericit', 40, 60, 36, { erou: true, slab: true }), STEA(66, 37, 12)], efect: 'lumina', centru: [56, 40],
          caseta: 'Puterea curge din el ca un râu de lumină.' },
        { loc: 'cetate-nori', actori: [STEA(50, 40, 22, { a: 'creste' })], efect: 'fulger lumina scantei', centru: [50, 30], zguduie: true, sunet: 'ZZZAAAP!', sunetPoz: [78, 22],
          text: 'Marea Scânteie se aprinde, mai puternică decât oricând!' },
      ] },
      { loc: 'oras-noapte', actori: [RADU(30, 94, 22, { a: 'sare' }), M('cifo', 'fericit', 70, 94, 34)], efect: 'curcubeu stele',
        caseta: 'Până jos, în Orașul Isteț, cerul se umple de lumini colorate.', baloane: [{ a: 0, t: 'Uitați! Cerul dansează!', fel: 'striga', dx: 4 }] },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA(), K('trist', 50, 94, 44, { a: 'cade' })], efect: 'lumina', centru: [50, 30], caseta: 'Kooli coboară încet. Pelerina a dispărut.',
          baloane: [{ a: 1, t: 'Acum sunt doar Kooli.', dx: 18 }] },
        { loc: 'cetate-nori', actori: [STEA(), ZVAC('fericit', 30, 66, 16, { a: 'sare' }), K('fericit', 72, 94, 40)], efect: 'lumina inimi', centru: [50, 30],
          baloane: [{ a: 1, t: 'Doar Kooli? Ești cel mai curajos din toată cetatea!', fel: 'striga', dx: 6 }] },
        { loc: 'cetate-nori', actori: [STEA(), BUNICA('fericit', 50, 86, 40)], efect: 'lumina', centru: [50, 30], decor: [OCHELARI(50, 86, 40)],
          baloane: [{ a: 1, t: 'Ai ales binele tuturor. Asta e cea mai mare putere.', dx: 16 }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [STEA(), BUNICA('fericit', 30, 86, 30), Z('mirat', 72, 66, 16)], efect: 'lumina', centru: [50, 30], decor: [OCHELARI(30, 86, 30)],
          baloane: [{ a: 1, t: 'Zum, draga mea, acum că ai venit acasă… rămâi cu noi?', dx: 4 }] },
        { loc: 'cetate-nori', actori: [Z('mirat', 50, 76, 34)], efect: 'lumina', centru: [50, 30], zoom: true,
          baloane: [{ a: 0, t: 'Să rămân acasă… sau să plec cu Kooli?', fel: 'gand' }], text: 'Ce va alege Zum?' },
      ] },
    ],
  },
  {
    id: 'kf5-10', nr: 10, icon: '🌠', titlu: 'O scânteie a mea', final: 'va-urma',
    panouri: [
      { loc: 'cetate-nori', actori: [STEA(), BUNICA('fericit', 80, 88, 26), Z('trist', 50, 62, 20, { a: 'pluteste' }), K('ganditor', 20, 94, 34)], efect: 'lumina', centru: [50, 30], decor: [OCHELARI(80, 88, 26)],
        caseta: 'Zum se uită când la bunica ei, când la Kooli.', baloane: [{ a: 2, t: 'Îi iubesc pe amândoi…', fel: 'gand' }] },
      { grila: [
        { loc: 'cetate-nori', actori: [K('fericit', 32, 94, 44), Z('trist', 72, 64, 14)], efect: 'lumina', centru: [50, 30],
          baloane: [{ a: 0, t: 'Zum, dacă vrei să rămâi acasă, te înțeleg. Voi fi mereu prietenul tău.', dx: 14 }] },
        { loc: 'cetate-nori', actori: [BUNICA('fericit', 50, 86, 40)], efect: 'lumina', centru: [50, 30], decor: [OCHELARI(50, 86, 40)],
          baloane: [{ a: 0, t: 'Familia înseamnă și prietenii. Du-te cu Kooli, dar vino des acasă!' }] },
      ] },
      { grila: [
        { loc: 'cetate-nori', actori: [Z('fericit', 50, 74, 30, { a: 'sare' })], efect: 'inimi', centru: [50, 30],
          baloane: [{ a: 0, t: 'Da! Mulțumesc, bunico!', fel: 'striga' }] },
        { loc: 'cetate-nori', actori: [ZVAC('fericit', 30, 66, 16, { a: 'sare' }), K('curios', 70, 94, 40), E('🔔', 50, 74, 10, { a: 'leagana' })], efect: 'lumina', centru: [50, 30],
          baloane: [{ a: 0, t: 'Un clopoțel din cetate. Sună-l, și venim în ajutor!', dx: 8 }] },
        { loc: 'cer', actori: [TUN(26, 50, 20), B('fericit', 66, 82, 30), K('fericit', 64, 54, 14)], caseta: 'Tunețel și Bombănel îi duc acasă.',
          baloane: [{ a: 0, t: 'Tun încet, ca să nu vă sperii.', dy: 2 }, { a: 1, t: 'Pe noi nu ne mai sperii deloc!', dx: -20 }] },
      ] },
      { loc: 'piata', actori: [RADU(22, 92, 22, { a: 'sare' }), ANA(40), MATEI(56), K('fericit', 76, 94, 36), Z('fericit', 90, 60, 10)], efect: 'inimi', centru: [55, 40],
        caseta: 'În Orașul Isteț, toată lumea îi așteaptă în piață.', baloane: [{ a: 0, t: 'A fost furtună și nu mi-a fost frică!', fel: 'striga', dx: 8 }] },
      { grila: [
        { loc: 'oras', actori: [K('fericit', 36, 94, 40, { a: 'alearga' }), E('👵', 72, 92, 30)], decor: [['🧺', 46, 72, 8]], caseta: 'Kooli nu mai zboară ca fulgerul.',
          baloane: [{ a: 0, t: 'Merg mai încet, dar ajung la fel de bine!', dx: 6 }] },
        { loc: 'parc', actori: [RADU(28, 92, 22), K('ganditor', 52, 94, 38), B('fericit', 80, 40, 22)], decor: [['⚽', 80, 24, 6]],
          baloane: [{ a: 1, t: 'Fără zbor? Atunci cu o idee: Bombănel, ne ajuți?', dx: -4 }] },
        { loc: 'parc', actori: [ANA(30), K('fericit', 66, 94, 40)], decor: [['⚽', 50, 90, 6]],
          baloane: [{ a: 0, t: 'Vezi? Ești tot un erou. Un erou cu prieteni.', dx: 8 }] },
      ] },
      { grila: [
        { loc: 'scoala', actori: [M('labo', 'salut', 26, 92, 42)], decor: [['💧', 54, 44, 8], ['🌬️', 64, 44, 8], ['☀️', 74, 44, 8]], caseta: 'La școală, Labo vorbește despre energie.',
          baloane: [{ a: 0, t: 'Curentul din case se poate face din apă, din vânt și din soare.', dx: 26, dy: 12 }] },
        { loc: 'scoala', actori: [K('curios', 50, 94, 46)], baloane: [{ a: 0, t: 'Din vânt? Și din soare? Nu știam!' }] },
        { loc: 'scoala', actori: [K('bravo', 50, 94, 48, { a: 'sare' })], decor: [['✨', 52, 44, 7]], efect: 'scantei', centru: [50, 46], sunet: 'ZING!', sunetPoz: [80, 26],
          caseta: 'Și atunci, pe creștetul lui Kooli…', text: '…se aprinde o scânteie mică, mică.' },
      ] },
      { grila: [
        { loc: 'scoala', actori: [Z('fericit', 50, 76, 30, { a: 'sare' })],
          baloane: [{ a: 0, t: 'Kooli! Scânteia care se aprinde când înveți e a ta pentru totdeauna!' }] },
        { loc: 'scoala', actori: [K('bravo', 50, 94, 50)], efect: 'scantei', centru: [50, 46], zoom: true,
          baloane: [{ a: 0, t: 'Atunci o să învăț ceva nou în fiecare zi!', fel: 'striga' }] },
      ] },
      { grila: [
        { loc: 'gradina-noapte', actori: [K('curios', 24, 94, 40), Z('mirat', 60, 50, 12), E('🌠', 84, 26, 10, { a: 'zboara-dr' })], efect: 'stele',
          baloane: [{ a: 1, t: 'O stea căzătoare! Pune-ți o dorință!', dx: 4 }, { a: 0, t: 'Stai… își schimbă drumul. Vine spre noi!' }] },
        { loc: 'spatiu', actori: [E('🌠', 56, 56, 16, { a: 'pluteste' })], zoom: true,
          caseta: 'Departe, printre planete, cineva a văzut lumina cetății.', text: 'Cine este? Și ce vrea de la Kooli? Sezonul doi începe în curând. Va urma…' },
      ] },
    ],
  },
];

export default EPISOADE.map((ep) => ({ ...ep, panouri: ep.panouri.map(cuOchelari) }));
