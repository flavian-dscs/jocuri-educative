// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre subiect și predicat –
// ce știm deja (propoziția, substantivul, verbul, pronumele); părțile principale și părțile secundare; predicatul
// (ce face? ce fac? ce a făcut? ce va face?, acțiune sau stare, de obicei verb, poate avea mai multe cuvinte,
// se subliniază cu două linii); subiectul (cine? / ce?, substantiv comun sau propriu, pronume, mai multe nume,
// se subliniază cu o linie); ordinea de lucru, subiectul după predicat, potrivirea subiect–predicat, subiectul
// nescris (subînțeles); propoziția simplă și propoziția dezvoltată; capcane; aplicăm pe un text.
// Programa: „intuirea relațiilor simple dintre cuvinte: subiect-predicat”. Text original: „Prima zăpadă”, de Bipo.
// Variantele De bază și Completă: cl4-subiect-predicat(-complet). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-subiect-predicat-integral', baza: 'cl4-subiect-predicat', titlu: 'Cine face? Ce face? Subiectul și predicatul', icon: '🧩', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-subiect-predicat'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Părțile principale', 'Ce este predicatul', 'Ce este subiectul', 'Cum le găsim', 'Propoziția simplă și dezvoltată', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_S = '#bfdbfe', C_P = '#bbf7d0', C_G = '#fde68a';
// O propoziție scrisă cuvânt cu cuvânt, pe cartonașe: [text, rol]; rolul 's' = subiect, 'p' = predicat, 'x' = tăiat.
// mod: 'eticheta' (scrie dedesubt subiect / predicat), 'linii' (o linie sub subiect, două sub predicat) sau ''.
function prop(k, cuv, y = 110, mMax = 28, mod = 'eticheta') {
  const lat = (w, m) => w.length * m * 0.56 + 26;
  let m = mMax;
  while (cuv.reduce((a, [w]) => a + lat(w, m) + 10, -10) > 596 && m > 14) m--;
  let x = 312 - cuv.reduce((a, [w]) => a + lat(w, m) + 10, -10) / 2;
  const out = [];
  cuv.forEach(([w, r], i) => {
    const o = { k: `${k}${i}`, w, box: true, m, x: Math.round(x + lat(w, m) / 2), y };
    if (r === 's' || r === 'p') {
      Object.assign(o, { bg: r === 's' ? C_S : C_P, lumina: true });
      if (mod === 'eticheta') o.l = r === 's' ? 'subiect' : 'predicat';
      if (mod === 'linii') out.push({ k: `${k}${i}l`, w: (r === 's' ? '─' : '═').repeat(Math.max(3, Math.round(w.length * 0.9))), m: m + 4, c: r === 's' ? C_S : C_P, x: o.x, y: y + m + 14 });
    }
    if (r === 'x') o.tai = true;
    out.unshift(o);
    x += lat(w, m) + 10;
  });
  return out;
}
const eticheta = (k, w, y, bg = C_G, m = 22, x = 312) => ({ k, w, box: true, bg, m, x, y });
const emoji = (e, y = 80, m = 80, x = 312) => ({ k: 'em', e, x, y, m });

const CATEL = ['Cățelul', 'vecinului', 'latră', 'tare', 'la', 'poștaș.'];
const catel = (roluri) => prop('ca', CATEL.map((w, i) => [w, roluri[i] || '']), 210, 26);
const PASII = [
  eticheta('p1', '1. Găsesc predicatul: ce face? ce fac?', 150, C_P, 20),
  eticheta('p2', '2. Pun cine? sau ce? în fața lui', 220, C_S, 20),
  eticheta('p3', '3. Răspunsul este subiectul', 290, C_G, 20),
];
const titluZ = { k: 'tz', w: 'Prima zăpadă', x: 312, y: 35, m: 24, c: C_G };
const ZAPADA = [
  ['Fulgii', 'cad', 'încet.'],
  ['Pe', 'deal,', 'copiii', 'au urcat', 'cu', 'săniile.'],
  ['La', 'fereastră,', 'bunica', 'zâmbește.'],
  ['Mâine', 'vom face', 'un', 'om', 'de', 'zăpadă.'],
];
const ROLURI = [['s', 'p'], ['', '', 's', 'p'], ['', '', 's', 'p'], ['', 'p']];
const zapada = (gata) => [titluZ, ...ZAPADA.flatMap((r, i) => prop(`z${i}`, r.map((w, j) => [w, gata.includes(i) ? ROLURI[i][j] || '' : '']), 95 + i * 75, 22, 'linii'))];
const SCURT = [titluZ, ...[['Fulgii', 'cad.'], ['Copiii', 'au urcat.'], ['Bunica', 'zâmbește.'], ['(noi)', 'vom face.']].flatMap(([s, p], i) => prop(`c${i}`, [[s, 's'], [p, 'p']], 95 + i * 75, 24, 'linii'))];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre subiect și predicat: ce sunt, cum le găsim, cum le subliniem și ce capcane ne întind.', s: { obiecte: [emoji('🧩', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Numele sună greu, dar ideea e simplă. În aproape orice propoziție, cineva face ceva. Cine face este subiectul. Ce face este predicatul.', s: { obiecte: [eticheta('a', 'CINE face? → subiectul', 130, C_S, 30), eticheta('b', 'CE FACE? → predicatul', 230, C_P, 30)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Propoziția este o comunicare cu înțeles. Începe cu literă mare și se termină cu punct, cu semnul întrebării sau cu semnul exclamării.', s: { obiecte: [], creta: ['Ploaia udă grădina.', 'Ai văzut curcubeul?', 'Ce frumos ninge!'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Mai știi trei feluri de cuvinte. Substantivul numește ființe, lucruri sau fenomene ale naturii. Verbul arată ce face cineva. Pronumele ține locul unui nume: eu, tu, el, ea, noi, voi, ei, ele.', s: { creta: [], obiecte: [eticheta('a', 'substantiv: copil, bancă, ploaie', 100, C_S, 24), eticheta('b', 'verb: aleargă, citește, doarme', 180, C_P, 24), eticheta('c', 'pronume: eu, tu, el, ea, noi', 260, C_G, 24)] } },
  { c: 'B', q: { text: 'Care cuvânt este verb, adică arată ce face cineva?', var: ['sare', 'minge', 'repede'], corect: 'sare', bine: 'Bravo! Sare arată o acțiune, deci este verb. Minge este substantiv.', rau: 'Verbul arată ce face cineva. Copilul sare: sare este verbul. Minge este numele unui lucru.' } },
  { c: 'B', q: { text: 'Care cuvânt este pronume?', var: ['noi', 'casă', 'scrie'], corect: 'noi', bine: 'Corect! Noi ține locul numelor unor persoane: în loc de Ana și eu, spunem noi.', rau: 'Pronumele ține locul unui nume. Noi este pronume. Casă este substantiv, iar scrie este verb.' } },
  { c: 'C', poza: 'gandeste', t: 'Și ce legătură au aceste cuvinte cu subiectul și predicatul?' },

  // Părțile principale
  { cap: 2, c: 'B', poza: 'arata', t: 'Vei vedea imediat. Propoziția mea: Cățelul vecinului latră tare la poștaș. Tai cuvintele vecinului, tare, la și poștaș. Rămâne: cățelul latră. Tot înțelegem ce se întâmplă!', s: { obiecte: [emoji('🐕', 80, 80), ...catel(['', 'x', '', 'x', 'x', 'x'])] } },
  { c: 'B', poza: 'arata', t: 'Dar dacă tai cuvântul latră, propoziția se strică: nu mai știm ce face cățelul. La fel se întâmplă fără cuvântul cățelul. Ele sunt stâlpii propoziției.', s: { obiecte: [emoji('🐕', 80, 80), ...catel(['', '', 'x'])] } },
  { c: 'B', poza: 'arata', t: 'De aceea, subiectul și predicatul se numesc părțile principale ale propoziției. Celelalte cuvinte sunt părți secundare: ne spun al cui, cum, unde sau când și îmbogățesc propoziția.', s: { obiecte: [emoji('🐕', 70, 70), ...catel(['s', '', 'p'])] } },
  { c: 'B', q: { text: 'Care sunt părțile principale ale propoziției?', var: ['subiectul și predicatul', 'primul și ultimul cuvânt', 'părțile secundare'], corect: 'subiectul și predicatul', bine: 'Corect! Fără subiect și predicat, propoziția nu mai spune cine face și ce face.', rau: 'Locul cuvintelor nu contează. Părțile principale sunt subiectul și predicatul, stâlpii propoziției.' } },
  { c: 'B', q: { text: '„Ieri, fratele meu a câștigat un concurs.” Ce rămâne dacă păstrăm doar părțile principale?', rostit: 'Ieri, fratele meu a câștigat un concurs. Ce rămâne dacă păstrăm doar părțile principale?', var: ['fratele a câștigat', 'ieri a câștigat', 'fratele meu concurs'], corect: 'fratele a câștigat', bine: 'Bravo! Cine a câștigat? Fratele. Ieri, meu și concursul sunt părți secundare.', rau: 'Păstrăm cine face și ce face: fratele a câștigat. Ieri spune doar când.' }, s: { obiecte: [emoji('🏆', 80, 70), ...prop('fr', [['Ieri,'], ['fratele'], ['meu'], ['a câștigat'], ['un'], ['concurs.']], 220, 26)] } },

  // Ce este predicatul
  { cap: 3, c: 'B', poza: 'arata', t: 'Predicatul este partea principală de propoziție care arată ce face subiectul. Îl găsim cu întrebarea ce face, pentru unul singur, sau ce fac, pentru mai mulți.', s: { obiecte: [emoji('🐝', 70, 70), ...prop('a', [['Albinele'], ['adună', 'p'], ['nectar.']], 190), eticheta('q', 'Ce fac albinele? → adună', 300, C_P)] } },
  { c: 'B', poza: 'arata', t: 'Întrebarea se potrivește cu timpul. Pentru ce s-a întâmplat, întrebăm ce a făcut. Pentru ce se va întâmpla, întrebăm ce va face.', s: { obiecte: [], creta: ['Ce face? → cântă', 'Ce a făcut? → a cântat', 'Ce va face? → va cânta'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Predicatul este de obicei un verb. Arată o acțiune sau o stare: bebelușul doarme. Poate avea mai multe cuvinte, ca au plantat sau s-au întors. Le luăm pe toate împreună.', s: { creta: [], obiecte: [...prop('b', [['Bebelușul'], ['doarme.', 'p']], 90, 26), ...prop('d', [['au plantat', 'p'], ['s-au întors', 'p'], ['vor înflori', 'p']], 230, 26, '')] } },
  { c: 'B', poza: 'arata', t: 'În caiet, predicatul se subliniază cu două linii.', s: { obiecte: [emoji('✏️', 80, 70), ...prop('a', [['Albinele'], ['adună', 'p'], ['nectar.']], 210, 30, 'linii')] } },
  { c: 'B', q: { text: 'Care este predicatul? „Bunicul repară gardul.”', rostit: 'Care este predicatul în propoziția: Bunicul repară gardul?', var: ['repară', 'bunicul', 'gardul'], corect: 'repară', bine: 'Bravo! Ce face bunicul? Repară. Repară este predicatul.', rau: 'Întrebăm: ce face bunicul? Repară. Predicatul spune ce face.' }, s: { obiecte: [emoji('🔨'), ...prop('b', [['Bunicul'], ['repară'], ['gardul.']], 230)] } },
  { c: 'B', q: { text: 'Care este predicatul? „Rândunelele s-au întors din țările calde.”', rostit: 'Care este predicatul în propoziția: Rândunelele s-au întors din țările calde?', var: ['s-au întors', 'întors', 'rândunelele'], corect: 's-au întors', bine: 'Perfect! Ce au făcut rândunelele? S-au întors. Ai luat predicatul întreg.', rau: 'Ce au făcut rândunelele? S-au întors. Predicatul se ia întreg, cu toate cuvintele lui.' }, s: { obiecte: [emoji('🐦'), ...prop('a', [['Rândunelele'], ['s-au întors'], ['din'], ['țările'], ['calde.']], 230)] } },
  { c: 'B', q: { text: 'Ce întrebare punem pentru predicat? „Mâine, elevii vor merge în excursie.”', rostit: 'Ce întrebare punem pentru predicat în propoziția: Mâine, elevii vor merge în excursie?', var: ['ce vor face?', 'ce au făcut?', 'cine?'], corect: 'ce vor face?', bine: 'Corect! Acțiunea se va întâmpla mâine, iar elevii sunt mai mulți: ce vor face? Vor merge.', rau: 'Mâine înseamnă viitor, iar elevii sunt mai mulți. Întrebăm: ce vor face? Vor merge.' }, s: { obiecte: [emoji('🚌'), ...prop('a', [['Mâine,'], ['elevii'], ['vor merge'], ['în'], ['excursie.']], 230)] } },

  // Ce este subiectul
  { cap: 4, c: 'B', poza: 'arata', t: 'Subiectul este partea principală de propoziție care arată cine face acțiunea. Îl găsim punând cine, pentru ființe, sau ce, pentru lucruri, în fața predicatului.', s: { obiecte: [...prop('a', [['Fetița', 's'], ['desenează.', 'p']], 90), eticheta('q', 'Cine desenează? → fetița', 170, C_S), ...prop('t', [['Clopoțelul', 's'], ['sună.', 'p']], 250), eticheta('q2', 'Ce sună? → clopoțelul', 330, C_S)] } },
  { c: 'B', poza: 'arata', t: 'Subiectul este de obicei un substantiv, comun sau propriu, ca Dunărea. Poate fi și un pronume: el, noi. În caiet, subiectul se subliniază cu o singură linie.', s: { obiecte: [...prop('a', [['Dunărea', 's'], ['curge', 'p'], ['spre'], ['mare.']], 80, 26, 'linii'), ...prop('b', [['El', 's'], ['citește.', 'p']], 190, 26, 'linii'), ...prop('c', [['Noi', 's'], ['plecăm.', 'p']], 290, 26, 'linii')] } },
  { c: 'B', poza: 'arata', t: 'Subiectul poate avea și două nume: Ana și Mihai pictează. Cine pictează? Ana și Mihai. Amândoi fac acțiunea, deci amândoi intră în subiect.', s: { obiecte: [emoji('🎨'), ...prop('a', [['Ana', 's'], ['și'], ['Mihai', 's'], ['pictează.', 'p']], 230, 28, 'linii')] } },
  { c: 'B', q: { text: 'Care este subiectul? „Ursul doarme în bârlog.”', rostit: 'Care este subiectul în propoziția: Ursul doarme în bârlog?', var: ['ursul', 'doarme', 'bârlog'], corect: 'ursul', bine: 'Corect! Cine doarme? Ursul. Ursul este subiectul.', rau: 'Întâi predicatul: doarme. Apoi: cine doarme? Ursul. Acesta este subiectul.' }, s: { obiecte: [emoji('🐻'), ...prop('f', [['Ursul'], ['doarme'], ['în'], ['bârlog.']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Ei au construit o colibă.”', rostit: 'Care este subiectul în propoziția: Ei au construit o colibă?', var: ['ei', 'au construit', 'colibă'], corect: 'ei', bine: 'Bravo! Cine a construit? Ei. Un pronume poate fi subiect.', rau: 'Predicatul este au construit. Cine a construit? Ei. Pronumele ei este subiectul.' }, s: { obiecte: [emoji('🛖'), ...prop('a', [['Ei'], ['au construit'], ['o'], ['colibă.']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Mirela și Dan au cules căpșuni.”', rostit: 'Care este subiectul în propoziția: Mirela și Dan au cules căpșuni?', var: ['Mirela și Dan', 'Mirela', 'căpșuni'], corect: 'Mirela și Dan', bine: 'Corect! Au cules amândoi, deci subiectul are două nume.', rau: 'Cine a cules căpșuni? Mirela și Dan, amândoi. Căpșunile nu culeg nimic.' }, s: { obiecte: [emoji('🍓'), ...prop('a', [['Mirela'], ['și'], ['Dan'], ['au cules'], ['căpșuni.']], 230)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci subiectul este mereu primul cuvânt din propoziție?' },

  // Cum le găsim
  { cap: 5, c: 'B', poza: 'arata', t: 'Nu! Subiectul poate sta oriunde, chiar și după predicat. De aceea lucrăm mereu în aceeași ordine: întâi predicatul, apoi subiectul.', s: { obiecte: [emoji('🧭', 70, 70), ...PASII] } },
  { c: 'B', poza: 'arata', t: 'Pe ramură cântă o mierlă. Ce face? Cântă. Cine cântă? O mierlă. Subiectul a venit după predicat.', s: { obiecte: [emoji('🐦', 70, 70), ...prop('f', [['Pe'], ['ramură'], ['cântă', 'p'], ['o'], ['mierlă.', 's']], 200, 28, 'linii')] } },
  { c: 'B', q: { text: 'Care este subiectul? „În curte a intrat un cățel.”', rostit: 'Care este subiectul în propoziția: În curte a intrat un cățel?', var: ['cățel', 'curte', 'a intrat'], corect: 'cățel', bine: 'Excelent! Predicatul este a intrat. Cine a intrat? Un cățel.', rau: 'Întâi predicatul: a intrat. Apoi: cine a intrat? Un cățel. Curtea arată doar unde.' }, s: { obiecte: [emoji('🐶'), ...prop('f', [['În'], ['curte'], ['a intrat'], ['un'], ['cățel.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'Subiectul și predicatul se potrivesc ca două piese de puzzle. Copilul citește, dar copiii citesc. Când subiectul arată mai mulți, se schimbă și predicatul.', s: { obiecte: [...prop('a', [['Copilul', 's'], ['citește.', 'p']], 120), ...prop('b', [['Copiii', 's'], ['citesc.', 'p']], 250)] } },
  { c: 'B', q: { text: 'Care predicat se potrivește? „Păsările ___ pe gard.”', rostit: 'Care predicat se potrivește în propoziția: Păsările ... pe gard?', var: ['stau', 'stă'], corect: 'stau', bine: 'Bravo! Păsările sunt mai multe, deci predicatul este stau.', rau: 'Păsările sunt mai multe: ce fac? Stau. Stă se potrivește cu o singură pasăre.' }, s: { obiecte: [emoji('🐦'), ...prop('a', [['Păsările', 's'], ['___', 'p'], ['pe'], ['gard.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'Uneori subiectul nu e scris. Citesc o carte. Cine citește? Eu. Îl înțelegem din predicat. Îl numim subiect nescris sau subînțeles.', s: { obiecte: [emoji('📖'), ...prop('a', [['Citesc', 'p'], ['o'], ['carte.']], 200), { k: 'ns', w: '(eu)', box: true, bg: C_S, l: 'subiect subînțeles', m: 24, x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Care este subiectul subînțeles? „Mergem la teatru.”', rostit: 'Care este subiectul subînțeles în propoziția: Mergem la teatru?', var: ['noi', 'teatru', 'ei'], corect: 'noi', bine: 'Bravo! Cine merge? Noi. Predicatul mergem ne arată singur persoana.', rau: 'Spunem noi mergem, nu ei mergem. Subiectul nescris este noi.' }, s: { obiecte: [emoji('🎭'), ...prop('a', [['Mergem'], ['la'], ['teatru.']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul subînțeles? „Ai terminat tema?”', rostit: 'Care este subiectul subînțeles în propoziția: Ai terminat tema?', var: ['tu', 'eu', 'tema'], corect: 'tu', bine: 'Corect! Spunem tu ai terminat. Subiectul nescris este tu.', rau: 'Spunem tu ai terminat, nu eu ai terminat. Subiectul nescris este tu.' }, s: { obiecte: [emoji('📓'), ...prop('a', [['Ai terminat'], ['tema?']], 230)] } },

  // Propoziția simplă și dezvoltată
  { cap: 6, c: 'B', poza: 'arata', t: 'Propoziția simplă are doar părți principale: Copiii râd. Propoziția dezvoltată are și părți secundare: Copiii veseli râd în curte.', s: { obiecte: [eticheta('t1', 'simplă', 70, C_G, 22), ...prop('a', [['Copiii', 's'], ['râd.', 'p']], 130, 26, 'linii'), eticheta('t2', 'dezvoltată', 220, C_G, 22), ...prop('b', [['Copiii', 's'], ['veseli'], ['râd', 'p'], ['în'], ['curte.']], 280, 26, 'linii')] } },
  { c: 'C', poza: 'bucuros', t: 'Pisica toarce este simplă! Dacă spun pisica mea toarce lângă sobă, devine dezvoltată.' },
  { c: 'B', q: { text: 'Care propoziție este simplă?', var: ['Câinele latră.', 'Câinele latră la lună.', 'Câinele vecinului latră.'], corect: 'Câinele latră.', bine: 'Bravo! Are doar subiect și predicat.', rau: 'Propoziția simplă are doar subiect și predicat. La lună și vecinului sunt părți secundare.' }, s: { obiecte: [emoji('🐕', 170, 100)] } },
  { c: 'B', poza: 'arata', t: 'O dezvoltăm adăugând cuvinte care răspund la întrebări: care? unde? cum? Albina zboară devine: Albina harnică zboară din floare în floare.', s: { obiecte: [...prop('a', [['Albina', 's'], ['zboară.', 'p']], 110, 26, 'linii'), eticheta('s', '↓  care? unde?', 190, C_G, 20), ...prop('b', [['Albina', 's'], ['harnică'], ['zboară', 'p'], ['din'], ['floare'], ['în'], ['floare.']], 270, 26, 'linii')] } },
  { c: 'B', q: { text: 'Care este dezvoltarea corectă a propoziției „Ploaia cade.”?', rostit: 'Care este dezvoltarea corectă a propoziției: Ploaia cade?', var: ['Ploaia rece cade încet.', 'Ploaia rece încet.', 'Cade încet.'], corect: 'Ploaia rece cade încet.', bine: 'Corect! Am adăugat cuvinte, dar am păstrat subiectul și predicatul.', rau: 'Când dezvoltăm, păstrăm mereu subiectul și predicatul: Ploaia rece cade încet.' }, s: { obiecte: [emoji('🌧️', 170, 100)] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: primul cuvânt nu e mereu subiectul. Dimineața, cocoșul cântă. Dimineața spune doar când. Cine cântă? Cocoșul.', s: { obiecte: [emoji('🐓'), ...prop('a', [['Dimineața,'], ['cocoșul', 's'], ['cântă.', 'p']], 230)] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: subiectul face acțiunea, nu o suferă. Bunica a copt o plăcintă. Cine a copt? Bunica. Plăcinta nu coace nimic: ea a fost coaptă.', s: { obiecte: [emoji('🥧'), ...prop('a', [['Bunica', 's'], ['a copt', 'p'], ['o'], ['plăcintă.']], 230)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: numele unor acțiuni, ca plimbarea, sunt substantive, nu predicate. Plimbarea a durat mult. Ce a făcut plimbarea? A durat. Plimbarea este subiectul.', s: { obiecte: [emoji('🚶'), ...prop('a', [['Plimbarea', 's'], ['a durat', 'p'], ['mult.']], 230)] } },
  { c: 'C', poza: 'gandeste', t: 'Și în propozițiile cu semnul întrebării? Unde a plecat Andrei?' },
  { c: 'B', poza: 'arata', t: 'Lucrăm la fel. Predicatul este a plecat. Cine a plecat? Andrei. În întrebări, subiectul stă des după predicat.', s: { obiecte: [emoji('❓'), ...prop('a', [['Unde'], ['a plecat', 'p'], ['Andrei?', 's']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Toamna, din copaci cad frunzele.”', rostit: 'Care este subiectul în propoziția: Toamna, din copaci cad frunzele?', var: ['frunzele', 'toamna', 'copaci'], corect: 'frunzele', bine: 'Excelent! Ce cade? Frunzele. Toamna spune când, din copaci spune de unde.', rau: 'Predicatul este cad. Ce cade din copaci? Frunzele. Toamna spune doar când.' }, s: { obiecte: [emoji('🍂'), ...prop('a', [['Toamna,'], ['din'], ['copaci'], ['cad'], ['frunzele.']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Vântul a doborât un copac bătrân.”', rostit: 'Care este subiectul în propoziția: Vântul a doborât un copac bătrân?', var: ['vântul', 'copac', 'a doborât'], corect: 'vântul', bine: 'Bravo! Vântul face acțiunea, iar copacul o suferă.', rau: 'Cine sau ce a doborât? Vântul. Copacul nu doboară nimic, el a fost doborât.' }, s: { obiecte: [emoji('🌬️'), ...prop('a', [['Vântul'], ['a doborât'], ['un'], ['copac'], ['bătrân.']], 230)] } },
  { c: 'B', q: { text: 'Care este predicatul? „Cântecul a răsunat în sală.”', rostit: 'Care este predicatul în propoziția: Cântecul a răsunat în sală?', var: ['a răsunat', 'cântecul', 'sală'], corect: 'a răsunat', bine: 'Corect! Cântecul este numele unui lucru, iar a răsunat spune ce a făcut.', rau: 'Cântecul este substantiv. Ce a făcut cântecul? A răsunat. Acesta este predicatul.' }, s: { obiecte: [emoji('🎵'), ...prop('a', [['Cântecul'], ['a răsunat'], ['în'], ['sală.']], 230)] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm pe un text scurt: Prima zăpadă. Prima propoziție: Fulgii cad încet. Ce fac fulgii? Cad. Ce cade? Fulgii.', s: { obiecte: zapada([0]) } },
  { c: 'B', q: { text: '„Pe deal, copiii au urcat cu săniile.” Care este perechea subiect–predicat?', rostit: 'Pe deal, copiii au urcat cu săniile. Care este perechea subiect și predicat?', var: ['copiii, au urcat', 'deal, au urcat', 'copiii, săniile'], corect: 'copiii, au urcat', bine: 'Bravo! Cine a urcat? Copiii.', rau: 'Predicatul este au urcat. Cine a urcat? Copiii. Dealul arată doar unde.' }, s: { obiecte: zapada([0]) } },
  { c: 'B', q: { text: '„La fereastră, bunica zâmbește.” Care este subiectul?', rostit: 'La fereastră, bunica zâmbește. Care este subiectul?', var: ['bunica', 'fereastră', 'zâmbește'], corect: 'bunica', bine: 'Corect! Cine zâmbește? Bunica.', rau: 'Predicatul este zâmbește. Cine zâmbește? Bunica.' }, s: { obiecte: zapada([0, 1]) } },
  { c: 'B', q: { text: '„Mâine vom face un om de zăpadă.” Care este subiectul?', rostit: 'Mâine vom face un om de zăpadă. Care este subiectul?', var: ['noi, subînțeles', 'om', 'zăpadă'], corect: 'noi, subînțeles', bine: 'Excelent! Cine va face? Noi. Subiectul nu e scris, dar îl înțelegem din predicat.', rau: 'Predicatul este vom face. Cine va face? Noi. Omul de zăpadă este ce facem, nu cine face.' }, s: { obiecte: zapada([0, 1, 2]) } },
  { c: 'B', poza: 'bucuros', t: 'Dacă păstrăm doar perechile, rămâne povestea în scurt. Fulgii cad. Copiii au urcat. Bunica zâmbește. Noi vom face.', s: { obiecte: SCURT } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Subiectul și predicatul sunt părțile principale ale propoziției.', 'Predicatul arată ce face subiectul: ce face? ce fac? ce a făcut?', 'Subiectul arată cine face acțiunea: cine? sau ce?', 'Întâi găsim predicatul, apoi subiectul, oriunde ar sta.', 'Subiectul: o linie. Predicatul: două linii.', 'Subiectul poate fi subînțeles: Mergem, adică noi.', 'Propoziția simplă are doar subiect și predicat; cea dezvoltată are și părți secundare.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Părți principale: subiectul și predicatul.', 'Părți secundare: celelalte cuvinte din propoziție.', 'Subiect subînțeles: subiectul care nu e scris.', 'Propoziție simplă și propoziție dezvoltată.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Subiectul și predicatul sunt părțile principale ale propoziției. Celelalte cuvinte sunt părți secundare.',
    'Predicatul arată ce face subiectul. Întrebări: ce face? ce fac? ce a făcut? ce va face? Este de obicei un verb.',
    'Predicatul poate avea mai multe cuvinte (s-au întors, vor merge); le luăm pe toate împreună.',
    'Subiectul arată cine face acțiunea. Întrebări: cine? (ființe) sau ce? (lucruri). Este de obicei un substantiv sau un pronume.',
    'Întâi găsim predicatul, apoi punem cine? sau ce? în fața lui. Subiectul poate sta și după predicat.',
    'Subliniem subiectul cu o linie și predicatul cu două linii.',
    'Subiectul poate lipsi din propoziție: „Mergem la teatru.” (noi) – subiect subînțeles.',
    'Propoziția simplă are doar subiect și predicat. Propoziția dezvoltată are și părți secundare.',
  ],
  cuvinte: [
    { cuvant: 'părți principale', sens: 'subiectul și predicatul, fără de care propoziția nu are sens' },
    { cuvant: 'părți secundare', sens: 'cuvintele care îmbogățesc propoziția: spun al cui, cum, unde, când' },
    { cuvant: 'predicat', sens: 'arată ce face subiectul' },
    { cuvant: 'subiect', sens: 'arată cine face acțiunea' },
    { cuvant: 'subiect subînțeles', sens: 'subiectul care nu e scris, dar se înțelege din predicat' },
    { cuvant: 'propoziție dezvoltată', sens: 'propoziția care are și părți secundare' },
  ],
  intrebari: [
    { q: 'Subliniază subiectul și predicatul: „În pădure au înflorit ghioceii.”', r: 'Predicatul: au înflorit (două linii). Subiectul: ghioceii (o linie).' },
    { q: 'Care este subiectul în propoziția „Scriem o compunere.”?', r: 'noi – subiect subînțeles' },
    { q: 'Este simplă sau dezvoltată propoziția „Elevii harnici învață.”?', r: 'dezvoltată (are și cuvântul harnici, parte secundară)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi predicatul: ce face? Apoi subiectul: cine sau ce face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce întrebare ne ajută să găsim predicatul?', null, 'ce face?', ['cine?', 'unde?'], 'Predicatul spune ce face subiectul.'),
    e('Ce întrebare ne ajută să găsim subiectul?', null, 'cine? sau ce?', ['ce face?', 'când?'], 'Subiectul este cel care face acțiunea.'),
    e('Care este predicatul? „Mama gătește o supă.”', 'Care este predicatul în propoziția: Mama gătește o supă?', 'gătește', ['mama', 'supă'], 'Întrebăm: ce face mama?'),
    e('Care este subiectul? „Elevii cântă un cântec.”', 'Care este subiectul în propoziția: Elevii cântă un cântec?', 'elevii', ['cântă', 'cântec'], 'Întrebăm: cine cântă?'),
    e('Cum subliniem predicatul?', null, 'cu două linii', ['cu o linie', 'nu îl subliniem'], 'Subiectul are o linie, predicatul are două.'),
    // mediu
    e('Care este predicatul? „Turiștii vor vizita castelul.”', 'Care este predicatul în propoziția: Turiștii vor vizita castelul?', 'vor vizita', ['vizita', 'castelul'], 'Luăm predicatul întreg, cu toate cuvintele lui.'),
    e('Care este subiectul? „Pe lac plutește o lebădă.”', 'Care este subiectul în propoziția: Pe lac plutește o lebădă?', 'lebădă', ['lac', 'plutește'], 'Întâi predicatul, plutește. Apoi: cine plutește?'),
    e('Care este subiectul? „Ea udă florile.”', 'Care este subiectul în propoziția: Ea udă florile?', 'ea', ['udă', 'florile'], 'Un pronume poate fi subiect. Cine udă florile?'),
    e('Care propoziție este simplă?', null, 'Soarele strălucește.', ['Soarele strălucește puternic.', 'Soarele de vară strălucește.'], 'Propoziția simplă are doar subiect și predicat.'),
    e('Care predicat se potrivește? „Copiii ___ mingea.”', 'Care predicat se potrivește în propoziția: Copiii ... mingea?', 'aruncă', ['aruncăm', 'arunci'], 'Copiii sunt mai mulți: ce fac copiii?'),
    // de gândire
    e('Care este subiectul subînțeles? „Desenez un dragon.”', 'Care este subiectul subînțeles în propoziția: Desenez un dragon?', 'eu', ['dragon', 'el'], 'Cine desenează? Predicatul desenez arată singur persoana.'),
    e('Care este subiectul? „Ion și Maria plantează un brad.”', 'Care este subiectul în propoziția: Ion și Maria plantează un brad?', 'Ion și Maria', ['Ion', 'brad'], 'Cine plantează? Amândoi fac acțiunea.'),
    e('„Ana citește o carte.” De ce cuvântul carte NU este subiect?', 'În propoziția Ana citește o carte, de ce cuvântul carte nu este subiect?', 'nu face acțiunea', ['stă la sfârșit', 'are puține litere'], 'Subiectul este cel care face acțiunea: Ana citește.'),
    e('Care este predicatul? „Alergarea de dimineață îl înviorează pe bunic.”', 'Care este predicatul în propoziția: Alergarea de dimineață îl înviorează pe bunic?', 'înviorează', ['alergarea', 'dimineață'], 'Alergarea este un substantiv. Ce face alergarea?'),
  ];
}
