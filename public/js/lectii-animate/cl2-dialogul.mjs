// Comunicare în limba română, clasa a II-a: părțile unui dialog – începutul (salut, avem timp?, subiectul),
// continuarea (replici legate, întrebări de continuare, semne că ascultăm) și încheierea (mulțumim, ne salutăm);
// ordonăm replicile unui dialog scris cu linia de dialog. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dialogul', titlu: 'Dialogul: îl începem, îl continuăm, îl încheiem', icon: '💬', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-dialogul-incepe-continua-incheie'] };
export const CAPITOLE = ['Pornim', 'Începutul', 'Continuarea', 'Încheierea', 'Regula'];

// dialogul dintre Luca (verde) și Bianca (galben), replică cu replică
const DIALOG = coloanaCuv([
  ['d1', '— Bună, Bianca! Ai un minut? E despre excursie.'],
  ['d2', '— Sigur, spune!'],
  ['d3', '— Ce trebuie să luăm în rucsac?'],
  ['d4', '— Apă, un sandviș și o pelerină de ploaie.'],
  ['d5', '— Mulțumesc! Ne vedem mâine la autocar!'],
  ['d6', '— Pa, pe mâine!'],
], 50, { m: 18 }, 58).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));
const PARTI = (chei) => cu(DIALOG, chei, { lumina: true });
// replicile amestecate, apoi puse în ordine (aceleași chei, ca să se mute)
const AMESTEC = coloanaCuv([['o3', '— Pa, pe curând!'], ['o1', '— Bună! Mergi la bibliotecă?'], ['o2', '— Da. Vrei să vii și tu?']], 110, { m: 24 }, 90);
const ORDINE = coloanaCuv([['o1', '1. — Bună! Mergi la bibliotecă?'], ['o2', '2. — Da. Vrei să vii și tu?'], ['o3', '3. — Pa, pe curând!']], 110, { m: 24, bg: '#bbf7d0' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Un dialog seamănă cu o poveste mică: are un început, o continuare și un sfârșit. Azi învățăm ce spunem în fiecare parte.' },
  { c: 'C', poza: 'gandeste', t: 'Și de unde știu că un dialog a început cum trebuie?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Începutul are un salut, o întrebare dacă celălalt are timp și subiectul. Luca spune: Bună, Bianca! Ai un minut? E despre excursie.', s: { obiecte: PARTI(['d1', 'd2']) } },
  { c: 'B', poza: 'arata', t: 'Unui adult ocupat îi spunem: Mă scuzați, vă deranjez puțin? Dacă ne răspunde că nu are timp acum, așteptăm sau revenim mai târziu.', s: { obiecte: [{ k: 'em', e: '👩‍💼⏳', x: 312, y: 130, m: 100 }, { k: 'fr', w: 'Mă scuzați, vă deranjez puțin?', box: true, m: 24, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Care e un început bun de dialog?', var: ['Bună! Ai un minut?', 'Dă-mi caietul!', 'Pa, ne vedem!'], corect: 'Bună! Ai un minut?', bine: 'Bravo! Un salut și o întrebare politicoasă deschid dialogul.', rau: 'Începem cu un salut și întrebăm dacă celălalt are timp: Bună! Ai un minut?' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dialogul continuă cu întrebări și răspunsuri despre același subiect. Fiecare replică se leagă de cea dinainte. Luca întreabă ce iau în rucsac, iar Bianca îi spune exact asta.', s: { obiecte: PARTI(['d3', 'd4']) } },
  { c: 'B', poza: 'arata', t: 'Ca dialogul să meargă mai departe, punem întrebări noi: Și apoi? De ce? Cum a fost? Sau arătăm că ascultăm: Interesant! Chiar așa?', s: { obiecte: [...randCuv([['c1', 'Și apoi?'], ['c2', 'De ce?'], ['c3', 'Cum a fost?']], 140, { m: 26, bg: '#bfdbfe' }), ...randCuv([['c4', 'Interesant!'], ['c5', 'Chiar așa?']], 270, { m: 26, bg: '#fde68a' })] } },
  { c: 'B', q: { text: 'Colegul spune: Am fost la mare. Cum continui dialogul?', var: ['Ce ai văzut acolo?', 'Pa!', 'Eu am o minge.'], corect: 'Ce ai văzut acolo?', bine: 'Corect! Întrebarea ta se leagă de ce a spus el.', rau: 'Continuăm cu o întrebare despre același subiect: Ce ai văzut acolo?' }, s: { obiecte: [{ k: 'em', e: '🏖️', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă nu mai știu ce să spun, pot întreba: Dar tu ce părere ai?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Încheierea nu e bruscă. Mulțumim, spunem ce urmează și ne salutăm. Luca spune: Mulțumesc! Ne vedem mâine la autocar! Bianca răspunde: Pa, pe mâine!', s: { obiecte: PARTI(['d5', 'd6']) } },
  { c: 'B', poza: 'arata', t: 'Nu plecăm în mijlocul unei replici și nu întoarcem spatele. Dacă trebuie să plecăm, spunem: Scuze, trebuie să plec acum. Vorbim mai târziu!', s: { obiecte: [{ k: 'em', e: '🏃⌚', x: 312, y: 130, m: 100 }, { k: 'fr', w: 'Scuze, trebuie să plec. Vorbim mai târziu!', box: true, m: 20, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Cum încheiem frumos un dialog cu un vecin?', var: ['Mulțumesc! La revedere!', 'Gata, plec!', 'Nu mai vorbesc.'], corect: 'Mulțumesc! La revedere!', bine: 'Bravo! Am mulțumit și ne-am salutat.', rau: 'La sfârșit mulțumim și salutăm: Mulțumesc! La revedere!' } },
  { c: 'B', poza: 'arata', t: 'Acum un joc. Replicile unui dialog s-au amestecat pe tablă. Citește-le și gândește-te care trebuie să fie prima.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Care replică începe dialogul?', var: ['Bună! Mergi la bibliotecă?', 'Pa, pe curând!', 'Da. Vrei să vii?'], corect: 'Bună! Mergi la bibliotecă?', bine: 'Bravo! Dialogul începe cu salutul și o întrebare.', rau: 'Primul vine salutul: Bună! Mergi la bibliotecă?' }, s: { obiecte: cu(AMESTEC, 'o1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi salutul și întrebarea, apoi răspunsul, iar la sfârșit: Pa, pe curând!', s: { obiecte: ORDINE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei părți ale unui dialog.', s: { obiecte: [], card: { titlu: '⭐ Dialogul', randuri: ['Început: salut, o întrebare, subiectul.', 'Continuare: replici legate, Și apoi? De ce?', 'Încheiere: mulțumesc și un salut.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dialogul are început (salut), continuare (replici legate) și încheiere (mulțumim și salutăm).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cu ce începe un dialog?', null, 'cu un salut', ['cu La revedere', 'cu o ceartă']),
    e('Ce întrebi un adult ocupat?', null, 'Vă deranjez puțin?', ['Mă asculți?', 'Ce tot faci?']),
    e('Ce întrebare continuă dialogul?', null, 'Și apoi?', ['Gata?', 'Pa!']),
    e('Colegul spune: Am un cățel nou. Ce răspuns se leagă?', null, 'Cum îl cheamă?', ['Mâine plouă.', 'Am fost la mare.']),
    e('Cu ce încheiem un dialog?', null, 'mulțumim și salutăm', ['plecăm brusc', 'întoarcem spatele']),
    e('Ce semn punem înaintea fiecărei replici?', null, 'linia de dialog', ['punctul', 'virgula'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
  ];
}
