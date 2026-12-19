// Limba și literatura română, clasa a IV-a (varianta Completă): subiectul și predicatul, pe larg – părțile
// principale ale propoziției (celelalte cuvinte ne spun când, unde, cum); predicatul: ce face? / ce fac?, arată
// acțiunea sau starea, poate avea mai multe cuvinte (s-au întors); subiectul: cine? / ce?, pus în fața
// predicatului, este de obicei un substantiv sau un pronume (el, noi, ea); subliniem subiectul cu o linie și
// predicatul cu două linii; ordinea de lucru (întâi predicatul, apoi subiectul); capcane: cuvântul care răspunde
// la „ce face subiectul cu…” nu e subiect (plăcinta), subiectul după predicat, primul cuvânt care nu e subiect,
// subiectul nescris (mergem: noi), subiectul cu două nume (Ana și Mihai); aplicăm: perechile dintr-un text și
// povestea în scurt. Varianta De bază: cl4-subiect-predicat. Text original: „Furtuna de vară”, de Bipo. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-subiect-predicat-complet', baza: 'cl4-subiect-predicat', titlu: 'Cine face? Ce face? Subiectul și predicatul', icon: '🧩', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-subiect-predicat'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const C_S = '#bfdbfe', C_P = '#bbf7d0';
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
const eticheta = (k, w, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x: 312, y });
const emoji = (e, y = 80, m = 80) => ({ k: 'em', e, x: 312, y, m });

const SORA = [['Ieri seară,'], ['sora'], ['mea cea mică'], ['a cântat'], ['frumos'], ['la serbare.']];
const sora = (roluri) => {
  const r = SORA.map(([w], i) => [w, roluri[i] || '']);
  return [...prop('so', r.slice(0, 3), 190, 26), ...prop('sp', r.slice(3), 280, 26)];
};
const PASII = [
  eticheta('p1', '1. Găsesc predicatul: ce face? ce fac?', 160, C_P, 20),
  eticheta('p2', '2. Pun cine? sau ce? în fața predicatului', 240, C_S, 20),
  eticheta('p3', '3. Răspunsul este subiectul', 320, '#fde68a', 20),
];
const titluF = { k: 'tf', w: 'Furtuna de vară', x: 312, y: 35, m: 24, c: '#fde68a' };
const FURTUNA = [
  [['Cerul'], ['s-a întunecat.']],
  [['Deodată,'], ['au căzut'], ['primii'], ['stropi.']],
  [['Copiii'], ['au alergat'], ['sub'], ['șopron.']],
  [['După'], ['furtună,'], ['pe'], ['cer'], ['a apărut'], ['curcubeul.']],
];
const ROLURI = [['s', 'p'], ['', 'p', '', 's'], ['s', 'p'], ['', '', '', '', 'p', 's']];
const furtuna = (gata) => [titluF, ...FURTUNA.flatMap((r, i) => prop(`r${i}`, r.map(([w], j) => [w, gata.includes(i) ? ROLURI[i][j] || '' : '']), 95 + i * 75, 22, ''))];
const SCURT = [titluF, ...[['Cerul', 's-a întunecat.'], ['Stropii', 'au căzut.'], ['Copiii', 'au alergat.'], ['Curcubeul', 'a apărut.']].flatMap(([s, p], i) => prop(`c${i}`, [[s, 's'], [p, 'p']], 95 + i * 75, 24, 'linii'))];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cercetăm pe larg scheletul propoziției: subiectul și predicatul. Când le găsești, înțelegi orice propoziție, oricât de lungă ar fi.', s: { obiecte: [emoji('🦴', 170, 110)] } },
  { c: 'B', poza: 'arata', t: 'Un joc: scriem o telegramă, un mesaj în care fiecare cuvânt costă. Propoziția este: Ieri seară, sora mea cea mică a cântat frumos la serbare. Ce păstrăm, ca mesajul să aibă încă sens?', s: { obiecte: [emoji('✉️', 80), ...sora([])] } },
  { c: 'C', poza: 'gandeste', t: 'Aș păstra doar sora a cântat. Așa știm cine a făcut ceva și ce a făcut.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai găsit părțile principale ale propoziției. Sora este subiectul, a cântat este predicatul. Celelalte cuvinte ne spun când, cum, unde, dar propoziția poate trăi și fără ele.', s: { obiecte: [emoji('✉️', 80), ...sora(['x', 's', 'x', 'p', 'x', 'x'])] } },
  { c: 'B', q: { text: 'Care sunt părțile principale ale propoziției?', rostit: null, var: ['subiectul și predicatul', 'primul și ultimul cuvânt', 'cuvintele cele mai lungi'], corect: 'subiectul și predicatul', bine: 'Corect! Fără subiect și predicat, propoziția nu mai spune cine și ce face. Celelalte cuvinte doar o îmbogățesc.', rau: 'Locul și lungimea cuvintelor nu contează. Părțile principale sunt subiectul și predicatul: cine și ce face.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu predicatul. Predicatul arată ce face subiectul. Îl găsim cu întrebarea ce face, pentru unul, și ce fac, pentru mai mulți. Albinele adună nectar. Ce fac albinele? Adună.', s: { obiecte: [emoji('🐝'), ...prop('a', [['Albinele'], ['adună', 'p'], ['nectar.']], 220), eticheta('q', 'Ce fac albinele? → adună', 320, C_P)] } },
  { c: 'B', poza: 'arata', t: 'Predicatul este de obicei un verb. Arată nu doar mișcări, ci și stări: bebelușul doarme, cartea stă pe raft. Și poate avea mai multe cuvinte: au zburat, vor sosi, se ascunde.', s: { obiecte: [...prop('b', [['Bebelușul'], ['doarme.', 'p']], 70, 26), ...prop('c', [['Cartea'], ['stă', 'p'], ['pe'], ['raft.']], 160, 26), ...prop('d', [['au zburat', 'p'], ['vor sosi', 'p'], ['se ascunde', 'p']], 280, 26, '')] } },
  { c: 'B', q: { text: 'Care este predicatul? „Rândunelele s-au întors din țările calde.”', rostit: 'Care este predicatul în propoziția: Rândunelele s-au întors din țările calde?', var: ['s-au întors', 'întors', 'rândunelele'], corect: 's-au întors', bine: 'Bravo! Ce au făcut rândunelele? S-au întors. Predicatul are aici mai multe cuvinte legate, și le luăm pe toate.', rau: 'Întrebăm: ce au făcut rândunelele? S-au întors. Predicatul se ia întreg: s-au întors, nu doar întors.' }, s: { obiecte: [emoji('🐦'), ...prop('a', [['Rândunelele'], ['s-au întors'], ['din'], ['țările'], ['calde.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'Acum subiectul. Subiectul arată cine face acțiunea. Îl găsim punând cine sau ce în fața predicatului. Cine adună nectar? Albinele. Pentru ființe întrebăm cine, pentru lucruri întrebăm ce: ce a sunat? Telefonul.', s: { obiecte: [...prop('a', [['Albinele', 's'], ['adună', 'p'], ['nectar.']], 90), eticheta('q', 'Cine adună? → albinele', 170, C_S), ...prop('t', [['Telefonul', 's'], ['a sunat.', 'p']], 260), eticheta('q2', 'Ce a sunat? → telefonul', 340, C_S)] } },
  { c: 'B', poza: 'arata', t: 'Subiectul este de obicei un substantiv, ca albinele sau telefonul. Poate fi însă și un pronume, care ține locul unui nume: el citește, noi plecăm, ea scrie.', s: { obiecte: [...prop('a', [['El', 's'], ['citește.', 'p']], 90, 26), ...prop('b', [['Noi', 's'], ['plecăm.', 'p']], 190, 26), ...prop('c', [['Ea', 's'], ['scrie.', 'p']], 290, 26)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Ei au construit o colibă.”', rostit: 'Care este subiectul în propoziția: Ei au construit o colibă?', var: ['ei', 'au construit', 'colibă'], corect: 'ei', bine: 'Corect! Cine a construit? Ei. Pronumele ei ține locul numelor celor care au construit coliba.', rau: 'Întâi predicatul: au construit. Apoi: cine a construit? Ei. Un pronume poate fi subiect.' }, s: { obiecte: [emoji('🛖'), ...prop('a', [['Ei'], ['au construit'], ['o'], ['colibă.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'În caiet, ca să se vadă scheletul propoziției, subliniem subiectul cu o linie și predicatul cu două linii. Albinele, o linie. Adună, două linii.', s: { obiecte: [emoji('✏️', 80, 70), ...prop('a', [['Albinele', 's'], ['adună', 'p'], ['nectar.']], 210, 30, 'linii')] } },
  { c: 'B', poza: 'arata', t: 'Ordinea de lucru este mereu aceeași. Întâi găsim predicatul, cu ce face. Apoi punem cine sau ce în fața lui. Răspunsul este subiectul.', s: { obiecte: [emoji('🧭', 70, 70), ...PASII] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Încearcă tu! Bunica a copt o plăcintă cu mere. Începe cu predicatul.', s: { obiecte: [emoji('🥧'), ...prop('a', [['Bunica'], ['a copt'], ['o'], ['plăcintă'], ['cu'], ['mere.']], 230)] } },
  { c: 'C', poza: 'gandeste', t: 'Ce a făcut bunica? A copt. Predicatul este a copt. Iar subiectul este plăcinta?' },
  { c: 'B', poza: 'arata', t: 'Predicatul e corect și l-ai luat întreg. Pentru subiect, punem întrebarea în fața predicatului: cine a copt? Bunica. Plăcinta nu coace nimic: ea răspunde la ce a copt bunica.', s: { obiecte: [emoji('🥧'), ...prop('a', [['Bunica', 's'], ['a copt', 'p'], ['o'], ['plăcintă'], ['cu'], ['mere.']], 230, 28, 'linii')] } },
  { c: 'B', q: { text: 'Care este subiectul? „Vântul a doborât un copac bătrân.”', rostit: 'Care este subiectul în propoziția: Vântul a doborât un copac bătrân?', var: ['vântul', 'copac', 'a doborât'], corect: 'vântul', bine: 'Bravo! Ce a doborât? Vântul. Vântul face acțiunea, iar copacul doar o suferă: el a fost doborât.', rau: 'Predicatul este a doborât. Cine sau ce face acțiunea? Vântul. Copacul nu doboară nimic, el a fost doborât.' }, s: { obiecte: [emoji('🌬️'), ...prop('a', [['Vântul'], ['a doborât'], ['un'], ['copac'], ['bătrân.']], 230)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: subiectul nu stă mereu la început. A sosit primăvara. Ce a sosit? Primăvara. De aceea nu ghicim după loc, ci întrebăm.', s: { obiecte: [emoji('🌷'), ...prop('a', [['A sosit', 'p'], ['primăvara.', 's']], 230)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: primul cuvânt nu e mereu subiectul. Dimineața, cocoșul cântă. Dimineața nu face nimic, doar spune când. Cine cântă? Cocoșul.', s: { obiecte: [emoji('🐓'), ...prop('a', [['Dimineața,'], ['cocoșul', 's'], ['cântă.', 'p']], 230)] } },
  { c: 'B', q: { text: 'Care este subiectul? „Toamna, din copaci cad frunzele.”', rostit: 'Care este subiectul în propoziția: Toamna, din copaci cad frunzele?', var: ['frunzele', 'toamna', 'copaci'], corect: 'frunzele', bine: 'Excelent! Predicatul este cad. Ce cade din copaci? Frunzele. Toamna arată doar când, iar din copaci arată de unde.', rau: 'Întâi predicatul: cad. Apoi: ce cade din copaci? Frunzele. Toamna spune doar când se întâmplă.' }, s: { obiecte: [emoji('🍂'), ...prop('a', [['Toamna,'], ['din'], ['copaci'], ['cad'], ['frunzele.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: subiectul care nu e scris. Citesc o carte. Cine citește? Eu, chiar dacă eu nu apare. Predicatul citesc ne spune singur cine face acțiunea. Spunem că subiectul este nescris.', s: { obiecte: [emoji('📖'), ...prop('a', [['Citesc', 'p'], ['o'], ['carte.']], 200, 28), { k: 'ns', w: '(eu)', box: true, bg: C_S, l: 'subiect nescris', m: 24, x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Care este subiectul nescris? „Mergem la teatru.”', rostit: 'Care este subiectul nescris în propoziția: Mergem la teatru?', var: ['noi', 'teatru', 'mergem'], corect: 'noi', bine: 'Bravo! Cine merge la teatru? Noi. Predicatul mergem ne arată singur că e vorba despre noi.', rau: 'Predicatul este mergem. Cine merge? Noi. Cuvântul noi nu e scris, dar îl înțelegem din predicat.' }, s: { obiecte: [emoji('🎭'), ...prop('a', [['Mergem'], ['la'], ['teatru.']], 230)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: subiectul cu două nume. Ana și Mihai pictează un tablou. Cine pictează? Ana și Mihai. Amândoi fac acțiunea, deci amândoi intră în subiect.', s: { obiecte: [emoji('🎨'), ...prop('a', [['Ana', 's'], ['și'], ['Mihai', 's'], ['pictează', 'p'], ['un'], ['tablou.']], 230, 28, 'linii')] } },
  { c: 'B', q: { text: 'Care este subiectul? „Mirela și Dan au cules căpșuni.”', rostit: 'Care este subiectul în propoziția: Mirela și Dan au cules căpșuni?', var: ['Mirela și Dan', 'Mirela', 'căpșuni'], corect: 'Mirela și Dan', bine: 'Corect! Cine a cules căpșuni? Mirela și Dan. Au cules amândoi, deci subiectul are două nume.', rau: 'Cine a cules căpșuni? Mirela și Dan, amândoi. Căpșunile nu culeg nimic, ele sunt culese.' }, s: { obiecte: [emoji('🍓'), ...prop('a', [['Mirela'], ['și'], ['Dan'], ['au cules'], ['căpșuni.']], 230)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm pe un text scurt, Furtuna de vară. Cerul s-a întunecat. Deodată, au căzut primii stropi. Copiii au alergat sub șopron. După furtună, pe cer a apărut curcubeul.', s: { obiecte: furtuna([]) } },
  { c: 'B', poza: 'arata', t: 'Căutăm perechea din fiecare propoziție. Prima: ce a făcut cerul? S-a întunecat. Ce s-a întunecat? Cerul. Iată prima pereche.', s: { obiecte: furtuna([0]) } },
  { c: 'B', q: { text: 'Deodată, au căzut primii stropi. Care este subiectul?', rostit: null, var: ['stropi', 'deodată', 'au căzut'], corect: 'stropi', bine: 'Bravo! Ce a căzut? Stropii. Subiectul stă la sfârșit, iar deodată spune doar cum s-a întâmplat.', rau: 'Predicatul este au căzut. Ce a căzut? Stropii. Deodată nu face nimic, arată doar cum s-a întâmplat.' }, s: { obiecte: furtuna([0]) } },
  { c: 'C', poza: 'bucuros', t: 'A treia e ușoară! Predicatul este au alergat, iar subiectul este copiii.', s: { obiecte: furtuna([0, 1, 2]) } },
  { c: 'B', q: { text: 'După furtună, pe cer a apărut curcubeul. Care este perechea?', rostit: null, var: ['curcubeul, a apărut', 'cer, a apărut', 'furtună, curcubeul'], corect: 'curcubeul, a apărut', bine: 'Perfect! Ce a apărut? Curcubeul. După furtună spune când, iar pe cer spune unde.', rau: 'Predicatul este a apărut. Ce a apărut? Curcubeul. Cerul și furtuna arată doar unde și când.' }, s: { obiecte: furtuna([0, 1, 2]) } },
  { c: 'B', poza: 'bucuros', t: 'Ai găsit toate perechile! Dacă le păstrăm doar pe ele, rămâne povestea în scurt: Cerul s-a întunecat. Stropii au căzut. Copiii au alergat. Curcubeul a apărut.', s: { obiecte: SCURT } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre subiect și predicat.', s: { obiecte: [], card: { titlu: '⭐ Subiectul și predicatul', randuri: ['Sunt părțile principale ale propoziției.', 'Predicatul spune ce face: ce face? ce fac?', 'Subiectul spune cine face: cine? sau ce?', 'Întâi predicatul, apoi subiectul, oriunde ar sta.', 'Subiectul poate fi nescris: Mergem, adică noi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi predicatul: ce face? Apoi subiectul: cine sau ce face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce întrebare ne ajută să găsim predicatul?', null, 'ce face?', ['cine?', 'unde?'], 'Predicatul spune ce face subiectul.'),
    b('Care este subiectul? „Pisica bea lapte.”', 'Care este subiectul în propoziția: Pisica bea lapte?', 'pisica', ['bea', 'lapte'], 'Întrebăm: cine bea lapte?'),
    b('Care este predicatul? „Păsările zboară spre sud.”', 'Care este predicatul în propoziția: Păsările zboară spre sud?', 'zboară', ['păsările', 'sud'], 'Întrebăm: ce fac păsările?'),
    // mediu
    e('Care este subiectul? „În parc s-a deschis o cofetărie.”', 'Care este subiectul în propoziția: În parc s-a deschis o cofetărie?', 'cofetărie', ['parc', 's-a deschis'], 'Întâi predicatul, s-a deschis. Apoi: ce s-a deschis?'),
    e('Care este predicatul? „Turiștii vor vizita castelul.”', 'Care este predicatul în propoziția: Turiștii vor vizita castelul?', 'vor vizita', ['vizita', 'castelul'], 'Luăm predicatul întreg, cu toate cuvintele lui.'),
    e('Care este subiectul nescris? „Desenez un dragon.”', 'Care este subiectul nescris în propoziția: Desenez un dragon?', 'eu', ['dragon', 'el'], 'Cine desenează? Predicatul desenez arată singur persoana.'),
    // de gândire
    e('Care este subiectul? „Ion și Maria plantează un brad.”', 'Care este subiectul în propoziția: Ion și Maria plantează un brad?', 'Ion și Maria', ['Ion', 'brad'], 'Cine plantează? Amândoi fac acțiunea.'),
    e('„Ana citește o carte.” De ce cuvântul carte NU este subiect?', 'În propoziția Ana citește o carte, de ce cuvântul carte nu este subiect?', 'nu face acțiunea', ['stă la sfârșit', 'are prea multe litere'], 'Subiectul este cel care face acțiunea: Ana citește.'),
  ];
}
