// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Mediul de viață – lacul, iazul, balta. Apa
// stătătoare și apa curgătoare; ce este un mediu de viață; lacuri naturale (Sfânta Ana, în craterul unui vulcan stins) și
// făcute de oameni, cu baraj (Vidraru); iazul cu dig, balta care seacă; zonele lacului (malul, suprafața, apa, fundul cu
// melci, scoici și raci); nufărul (rădăcina în mâl, codița lungă), papura (spicul maro, rogojini) și stuful (acoperișuri);
// exersăm: broasca (ouăle în apă, mormolocul cu branhii, broasca cu plămâni și prin piele), cum se potrivesc peștele, rața
// și broasca cu apa, larva libelulei; capcanele (libelula nu înțeapă, rațelor nu le dăm pâine, gheața subțire, la apă doar
// cu un adult); aplicăm: cine pe cine mănâncă (plante, pești mici, știuca, bâtlanul), bobocii adunați, apa murdărită.
// Varianta De bază: cl2-balta-lacul. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-balta-lacul-complet', baza: 'cl2-balta-lacul', titlu: 'Mediul de viață: lacul, iazul, balta', icon: '🐸', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-balta-lacul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const sir = (e, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => e.repeat(Math.min(5, n - i * 5))).join(' ');

// două feluri de ape
const APE = [
  et('ac', 'apă curgătoare', 170, 60, '#bbf7d0', 24), et('as', 'apă stătătoare', 454, 60, '#bfdbfe', 24),
  ...coloanaCuv([['c1', 'râul'], ['c2', 'pârâul']], 140, { m: 24, bg: '#dcfce7' }, 70, 170),
  ...coloanaCuv([['s1', 'lacul'], ['s2', 'iazul'], ['s3', 'balta']], 140, { m: 24, bg: '#dbeafe' }, 70, 454),
];
// lacul pe zone, de sus până la fund
const ZONE = [
  ob('z1e', '🌾', '', 80, 70, 56), et('z1', 'malul: stuful, papura', 330, 70, '#bbf7d0'),
  ob('z2e', '🪷', '', 80, 160, 56), et('z2', 'suprafața: nufărul, lintița', 330, 160, '#dbeafe'),
  ob('z3e', '🐟', '', 80, 250, 56), et('z3', 'apa: peștii', 330, 250, '#bfdbfe'),
  ob('z4e', '🐌', '', 80, 340, 56), et('z4', 'fundul, în mâl: melci, scoici, raci', 330, 340, '#fde68a'),
];
// viața broaștei, în cerc
const BROASCA = [
  ob('b1', '🐸', 'broasca', 312, 70, 70),
  et('b2', 'ouă în apă', 490, 190, '#bbf7d0'),
  et('b3', 'mormolocul', 312, 320, '#bbf7d0'),
  et('b4', 'broscuța', 134, 190, '#bbf7d0'),
  { k: 'bs', w: '🔄', x: 312, y: 190, m: 50 },
];
const lant = (items) => items.flatMap(([k, e, l], i) => [ob(k, e, l, 80 + i * 155, 160, 70), ...(i < items.length - 1 ? [{ k: `${k}s`, w: '➜', x: 157 + i * 155, y: 160, m: 34 }] : [])]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg lacul, iazul și balta: cum sunt, cine trăiește în ele și cum ne purtăm pe malul lor.' },
  { c: 'C', poza: 'bucuros', t: 'Lângă casa bunicilor e o baltă plină de broaște. Seara orăcăie toate odată!' },
  { c: 'B', poza: 'arata', t: 'Mai întâi, două feluri de ape. Râul și pârâul au apă curgătoare, care merge mereu la vale. Lacul, iazul și balta au apă stătătoare, care stă pe loc.', s: { obiecte: APE } },
  { c: 'B', q: { text: 'Care apă este stătătoare?', var: ['iazul', 'râul', 'pârâul'], corect: 'iazul', bine: 'Bravo! Apa iazului stă pe loc. Râul și pârâul curg.', rau: 'Râul și pârâul au apă curgătoare. Iazul, ca lacul și balta, are apă stătătoare.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare apă stătătoare este un mediu de viață: un loc unde plantele și animalele găsesc apă, hrană și adăpost. Lacul este mare și adânc.', s: { obiecte: [ob('lm', '🏞️', 'lacul: mare și adânc', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Unele lacuri sunt făcute de natură. Lacul Sfânta Ana stă în craterul unui vulcan stins. Alte lacuri sunt făcute de oameni, care opresc un râu cu un zid uriaș, numit baraj, ca la lacul Vidraru.', s: { obiecte: [ob('l1', '🌋', 'Sfânta Ana: lac natural', 190, 150, 100), ob('l2', '🧱', 'Vidraru: lac cu baraj', 434, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'Iazul este un lac mic, făcut de oameni: ei opresc apa unui pârâu cu un dig de pământ. În iazuri se cresc adesea pești. Balta este mică și puțin adâncă. Se umple cu apă de ploaie și, vara, poate seca.', s: { obiecte: coloanaCuv([['i1', 'Iazul: mic, făcut de oameni, cu un dig'], ['i2', 'Balta: mică, puțin adâncă, poate seca vara']], 120, { m: 24, bg: '#bfdbfe' }, 110) } },
  { c: 'B', q: { text: 'Cu ce opresc oamenii apa unui iaz?', var: ['cu un dig', 'cu o plasă', 'cu niște pietricele'], corect: 'cu un dig', bine: 'Corect! Digul de pământ oprește apa pârâului, și așa se face iazul.', rau: 'Oamenii fac un dig de pământ, care oprește apa pârâului. Așa apare iazul.' } },
  { c: 'B', poza: 'arata', t: 'Lacul are mai multe zone, ca o casă cu etaje. Pe mal și în apa mică cresc stuful și papura. Pe suprafața apei plutesc nuferii și lintița.', s: { obiecte: cu(ZONE, ['z1', 'z2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai jos, în apă, înoată peștii. Pe fund, în mâl, trăiesc melci de baltă, scoici și raci. Fiecare viețuitoare își are locul ei.', s: { obiecte: cu(ZONE, ['z3', 'z4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nufărul își ține rădăcina în mâlul de pe fund. De acolo urcă o codiță lungă și moale, până la frunza care plutește. Florile lui pot fi albe sau galbene.', s: { obiecte: [ob('nf', '🪷', 'nufărul', 200, 120, 110), et('n1', 'rădăcina: în mâl', 440, 100, '#fde68a'), et('n2', 'codița: lungă, moale', 440, 170, '#bbf7d0'), et('n3', 'frunza: plutește', 440, 240, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Papura are în vârf un spic maro, moale ca o catifea. Stuful are în vârf un smoc pufos. Din frunzele papurii, oamenii împletesc rogojini și coșuri, iar cu stuf acoperă case.', s: { obiecte: [ob('pp', '🌾', 'papura: spic maro', 190, 150, 110), ob('st', '🌾', 'stuful: smoc pufos', 434, 150, 110), et('pu', 'rogojini, coșuri, acoperișuri', 312, 300, '#fde68a')] } },
  { c: 'B', q: { text: 'Unde își ține nufărul rădăcina?', var: ['în mâlul de pe fund', 'deasupra apei', 'în iarba de pe mal'], corect: 'în mâlul de pe fund', bine: 'Bravo! Rădăcina stă în mâl, iar frunza plutește sus, legată de o codiță lungă.', rau: 'Frunza nufărului plutește, dar rădăcina lui stă jos, în mâlul de pe fund.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum urmărim împreună broasca. Primăvara, ea depune în apă o grămăjoară de ouă, lipite într-un fel de jeleu. Din fiecare ou iese un mormoloc.', s: { obiecte: cu(BROASCA, ['b2', 'b3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Mormolocul e un pește? Are coadă și stă numai în apă.' },
  { c: 'B', poza: 'arata', t: 'Seamănă cu un pește, dar nu este. La început, mormolocul respiră cu branhii. Apoi îi cresc picioare, coada dispare și devine broscuță. Broasca mare respiră cu plămâni și o parte prin piele.', s: { obiecte: cu(BROASCA, ['b4', 'b1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce îi crește mormolocului ca să devină broască?', var: ['picioarele', 'aripile', 'solzii'], corect: 'picioarele', bine: 'Corect! Îi cresc picioarele, iar coada dispare încet.', rau: 'Mormolocului îi cresc picioarele, iar coada dispare. Așa devine broscuță.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare animal e potrivit pentru apă. Peștele are corp alunecos, înotătoare și branhii. Rața are pielițe între degete și pene care nu se udă. Broasca are picioarele din spate lungi și puternice.', s: { obiecte: rand([['a1', '🐟', 'înotătoare, branhii'], ['a2', '🦆', 'pielițe între degete'], ['a3', '🐸', 'picioare puternice']], 160, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Și libelula e un animal de apă, pentru că zboară deasupra lacului!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Libelula mare zboară prin aer. Dar puiul ei, numit larvă, trăiește în apă luni sau chiar ani. Apoi urcă pe o tulpină de stuf, iar din el iese libelula.', s: { obiecte: [et('lv', 'larva: în apă', 190, 200, '#bfdbfe', 24), { k: 'ls', w: '➜', x: 312, y: 200, m: 40 }, et('lb', 'libelula: în aer', 434, 200, '#bbf7d0', 24)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: libelula nu înțeapă oamenii. Ea prinde din zbor țânțari și alte insecte mici. Așa ne ajută!', s: { obiecte: [et('lb', 'libelula nu înțeapă', 200, 160, '#bbf7d0', 24), ob('tz', '🦟', 'prinde țânțari', 450, 160, 80)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rațelor nu le dăm pâine. Pâinea le umple burta, dar nu le hrănește, iar resturile murdăresc apa. Rațele își găsesc singure hrana în lac.', s: { obiecte: [ob('pi', '🍞', '', 200, 150, 90, { tai: true }), ob('ra', '🦆', 'hrana ei e în lac', 424, 150, 110)] } },
  { c: 'B', q: { text: 'Ce facem când vedem rațe pe lac?', var: ['le privim de pe mal', 'le aruncăm pâine', 'le fugărim'], corect: 'le privim de pe mal', bine: 'Corect! Le privim liniștit și le lăsăm să-și caute singure hrana.', rau: 'Pâinea nu le hrănește și murdărește apa. Rațele le privim liniștit, de pe mal.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: gheața. Iarna, lacul îngheață doar la suprafață. Dedesubt, apa rămâne lichidă, iar peștii trăiesc mai departe. Gheața se poate rupe ușor, așa că nu mergem niciodată pe ea!', s: { obiecte: [et('gh', 'gheață', 312, 90, '#e0f2fe', 26), ob('gp', '🐟', 'apă lichidă', 312, 220, 80), ob('gn', '🚶', '', 520, 70, 60, { tai: true })] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu peștii când lacul îngheață?', var: ['trăiesc sub gheață', 'îngheață și ei', 'ies pe mal'], corect: 'trăiesc sub gheață', bine: 'Bravo! Îngheață doar stratul de sus. Dedesubt, apa e lichidă și peștii înoată încet.', rau: 'Îngheață doar apa de deasupra. Sub gheață, apa rămâne lichidă și peștii trăiesc mai departe.' } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță: la lac sau la baltă mergem doar cu un adult. Malul poate fi alunecos, iar apa poate fi adâncă. Nu intrăm în apă unde nu avem voie.', s: { obiecte: [ob('sf', '👨‍👧', 'doar cu un adult', 312, 150, 120)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În lac, fiecare își are hrana lui. Peștii mici mănâncă plante mici și insecte. Știuca, cu dinții ei ascuțiți, vânează peștii mici. Bâtlanul, cu ciocul lung, prinde și pești, și broaște.', s: { obiecte: lant([['h1', '🌿', 'plante mici'], ['h2', '🐟', 'peștele mic'], ['h3', '🐟', 'știuca'], ['h4', '🐦', 'bâtlanul']]) } },
  { c: 'B', q: { text: 'Cine vânează peștii mici din lac?', var: ['știuca', 'nufărul', 'melcul'], corect: 'știuca', bine: 'Corect! Știuca are dinți ascuțiți și vânează alți pești.', rau: 'Nufărul este o plantă, iar melcul mănâncă plante. Știuca vânează peștii mici.' } },
  { c: 'B', q: { text: 'O rață are 7 boboci, alta are 5 boboci. Câți boboci sunt în total?', rostit: 'O rață are șapte boboci, alta are cinci boboci. Câți boboci sunt în total?', var: [12, 11, 13], corect: 12, bine: 'Bravo! Șapte plus cinci egal doisprezece boboci.', rau: 'Numără pe grupe de câte cinci: cinci, zece, apoi încă doi. Șapte plus cinci egal doisprezece.' }, s: { obiecte: [ob('r1', '🦆', '', 80, 90, 60), { k: 'r1b', e: sir('🐥', 7), x: 340, y: 90, m: 44 }, ob('r2', '🦆', '', 80, 200, 60), { k: 'r2b', e: sir('🐥', 5), x: 340, y: 200, m: 44 }], creta: ['7 + 5 = ?'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva aruncă gunoaie sau apă cu detergent în lac, apa se murdărește. Peștii nu mai au destul aer în apă, iar plantele și păsările suferă. De aceea ocrotim apele.', s: { obiecte: [ob('m1', '🗑️', '', 200, 150, 90, { tai: true }), ob('m2', '🏞️', 'apă curată', 424, 150, 110)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre lac, iaz și baltă.', s: { obiecte: [], card: { titlu: '⭐ Lacul, iazul, balta', randuri: ['Au apă stătătoare; râul are apă curgătoare.', 'Iazul e făcut de oameni, cu un dig; balta poate seca vara.', 'Plante: stuful și papura pe mal, nufărul pe apă.', 'Animale: pești, broaște, rațe, libelule, bâtlani.', 'Pe gheață nu mergem; la apă, doar cu un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Lacul, iazul și balta au apă stătătoare. Pe mal cresc stuful și papura, pe apă nufărul; în apă trăiesc pești, broaște și larve de libelule.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum este apa unei bălți?', null, 'stătătoare', ['curgătoare', 'sărată']),
    b('Ce plantă plutește pe apa lacului?', null, 'nufărul', ['papura', 'stejarul']),
    b('Cum se numește puiul de broască?', null, 'mormolocul', ['bobocul', 'iedul'], 'Din oul de broască iese mormolocul, care are coadă.'),
    // mediu
    e('Cu ce opresc oamenii apa unui iaz?', null, 'cu un dig', ['cu o plasă', 'cu o barcă'], 'Iazul e făcut de oameni: un dig de pământ oprește apa pârâului.'),
    e('Unde trăiește larva libelulei?', null, 'în apă', ['în copac', 'în nisip'], 'Libelula mare zboară, dar puiul ei trăiește în apă.'),
    e('Ce are papura în vârf?', null, 'un spic maro', ['o floare albă', 'un con'], 'Spicul papurii este maro și moale ca o catifea.'),
    // de gândire
    e('Două rațe au câte 6 boboci. Câți boboci sunt în total?', 'Două rațe au câte șase boboci. Câți boboci sunt în total?', 12, [8, 10], 'Șase plus șase, adică de două ori șase.'),
    e('De ce nu mergem pe gheața lacului?', null, 'se poate rupe', ['e prea frumoasă', 'e caldă'], 'Gheața poate fi subțire. Pe ea nu mergem niciodată.'),
  ];
}
