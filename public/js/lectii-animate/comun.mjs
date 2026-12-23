// Ce au în comun toate lecțiile animate: vocile, textul rostit și lista replicilor.
// Fiecare lecție e un fișier în acest dosar, cu:
//   LECTIE    = { id, titlu, icon, clasa, materie, mascota, catalog, joc }
//   CAPITOLE  = numele capitolelor (pentru butoanele de jos)
//   PASI      = dialogul, pas cu pas: { c: 'B' (profesorul) | 'C' (copilul), t: text, poza, s: starea tablei, q: întrebare }
//   exercitii() → [{ q, rostit?, var, corect, ajutor }] – exercițiile de după lecție
//   TABLA     = 'mere10' doar la lecția cu cutia de 10 (desen special); altfel tabla e cea generală.
// Lista lecțiilor e în index.mjs. Vocile se generează cu scripts/voci-lectie.mjs.

// Vocile ElevenLabs ale mascotelor (profesorii) și ale copilului.
export const VOCI_MASCOTE = {
  kooli: 'ANRS3e9rxJEXUpOhaPDb', // Andrei, tânăr
  cifo: 'am5XuPVtut7uKJQKMja2', // Mike L
  bipo: 'gbLy9ep70G3JW53cTzFC', // Corina Ioana
  feni: 'gCte8DU5EgI3W1KcuLSA', // Mikidutza
  labo: 'b4bnZ9y3ZRH0myLzE2B5', // Robert Mihai
  clepsi: '2V7k6GOisfFlHlBdz8ec', // Leon Ciobanu
  globi: 'Q1khAM9K4Mi6p5TK0ueC', // Liviu Mihai
  noti: 'GRHbHyXbUO8nF4YexVTa', // Anca
  penso: 'RjgBjNgGkuZd49zyCxIq', // Corina Capuccina
  semi: 'kZXTQfulCLOSFsxuZQHx', // Gabriela
  banu: 'h3aQ5g69oxB0wpernpfx', // Ciprian Pop
  frunzi: 'znn3xedzq0kO6JXbSRB6', // Ioana
  iepu: 'X6vOWkVPB3AcILSfttxa', // Mira (veselă)
  poni: 'S98OhkhaxeAKHEbhoLi7', // Andrei (matur)
  scutu: '8nBBDfYxYXmDNaqTCxPH', // Șerban Popescu
  bali: 'uRxQlQMA1BPSSdj5gXIK', // Cristina Amza
  inimi: '3z9q8Y7plHbvhDZehEII', // Antonia
  trusi: '3HlY0mcOyFbkSbYQHDGZ', // Maria (calmă)
  bufi: '9nKRcmsd1bEJbszIZ2HO', // Vasile Poenaru
  ursi: 'xG4i052SgPq8z1xDiWBg', // Maria, vocea lui Hori; Ursi primește vocea lui când se refac vocile
};
export const VOCE_BAIAT = 'mi9VH6tUBXzOLS3T4Zhl'; // Dede
export const VOCE_FATA = 'HIWBd2mSw96eGLhUFLqm'; // Mira

// Ce se aude (poate diferi de ce scrie în balon): numele copilului nu e înregistrat,
// așa că vocea spune „prietene/prietenă”, iar balonul arată numele.
// gen: M / F (un copil, acasă) sau P (toată clasa, în Modul Predare: „copii”, la plural).
export function rostire(t, gen) {
  if (gen === 'P')
    return t
      .replaceAll('încearcă tu', 'încercați voi')
      .replaceAll('{nume}', 'copii')
      .replaceAll('{singur}', 'singuri')
      .replaceAll('{pregatit}', 'pregătiți')
      .replaceAll('{atent}', 'atenți')
      .replaceAll('{curios}', 'curioși');
  const f = gen === 'F';
  return t
    .replaceAll('{nume}', f ? 'prietenă' : 'prietene')
    .replaceAll('{singur}', f ? 'singură' : 'singur')
    .replaceAll('{pregatit}', f ? 'pregătită' : 'pregătit')
    .replaceAll('{atent}', f ? 'atentă' : 'atent')
    .replaceAll('{curios}', f ? 'curioasă' : 'curios');
}
// Ce scrie în balon: numele adevărat al copilului.
export function textAfisat(t, copil) {
  return rostire(t.replaceAll('{nume}', copil.nume || (copil.gen === 'F' ? 'prietenă' : 'prietene')), copil.gen);
}
import { litereRo, faraNumeLitere, litereOpriteAcum, NUME_LITERE } from '../litere-rostite.mjs';
export { litereRo, faraNumeLitere, NUME_LITERE };
/** Vocea dinainte (fără numele literelor): înregistrările vechi rămân până se refac. */
export const pronuntaVeche = (t) =>
  String(t).replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1') // „345 000” → „345000” (grupele de câte trei cifre)
    .replace(/(\d)\s*%/g, '$1 la sută') // „25%” → „25 la sută”
    .replace(/\s*\+\s*/g, ' plus ').replace(/\s*=\s*/g, ' egal ').replace(/\b112\b/g, 'unu-unu-doi').replace(/\s+/g, ' ').trim();
// Semnele de calcul se spun în cuvinte (vocea citea „×” ca pe litera x, iar „−”, „:” deloc).
const OP = String.raw`[\d)\]]`, DUPA = String.raw`(?=\s*[\d(\[])`;
export const semneRostite = (t) =>
  String(t)
    .replace(/(terminat\s+\d+)\s*[-−–]\s*(?=\d)/g, '$1 la ') // scorul: „2 - 1” → „2 la 1”
    .replace(new RegExp(`(${OP})\\s*[×·]` + DUPA, 'g'), '$1 ori ')
    .replace(new RegExp(`(${OP})\\s*[-−–]\\s` + DUPA, 'g'), '$1 minus ')
    .replace(new RegExp(`(${OP})\\s+[−]` + DUPA, 'g'), '$1 minus ')
    .replace(new RegExp(String.raw`([)\]])\s+:` + DUPA, 'g'), '$1 împărțit la ') // „(50 - 14) : 4” (nu și ora „10 : 30”)
    .replace(new RegExp(`(${OP})\\s*÷` + DUPA, 'g'), '$1 împărțit la ')
    .replace(/(^|[\s(])[−]\s*(?=\d)/g, '$1minus ')
    .replace(/\s+/g, ' ');
export const pronunta = (t) => litereRo(semneRostite(pronuntaVeche(t)));

// Variantele de răspuns le citește și profesorul (pentru cei mici, care nu citesc încă), una câte una.
// Numerele le scriem în cuvinte („Doi.”): o cifră singură, vocea o citea greșit („Dub”, „Foarte”).
const UNITATI = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const SPRE = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const ZECI = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
const unaInCompus = (r, fem) => (fem && r === 1 ? 'una' : inCuvinte(r, fem)); // „o sută una”, nu „o sută o”
export function inCuvinte(n, fem = false) {
  if (n < 10) return fem && n === 2 ? 'două' : fem && n === 1 ? 'o' : UNITATI[n];
  if (n < 20) return fem && n === 12 ? 'douăsprezece' : SPRE[n - 10];
  if (n < 100) return ZECI[Math.floor(n / 10)] + (n % 10 ? ` și ${fem && n % 10 === 2 ? 'două' : fem && n % 10 === 1 ? 'una' : UNITATI[n % 10]}` : '');
  if (n < 1000) {
    const s = Math.floor(n / 100);
    return (s === 1 ? 'o sută' : `${inCuvinte(s, true)} sute`) + (n % 100 ? ` ${unaInCompus(n % 100, fem)}` : '');
  }
  if (n >= 1000000) {
    const mil = Math.floor(n / 1000000), dm = mil % 100;
    return (mil === 1 ? 'un milion' : `${inCuvinte(mil, mil % 10 !== 1)} ${mil >= 20 && (dm === 0 || dm >= 20) ? 'de ' : ''}milioane`) + (n % 1000000 ? ` ${unaInCompus(n % 1000000, fem)}` : '');
  }
  const m = Math.floor(n / 1000), d = m % 100;
  return (m === 1 ? 'o mie' : `${inCuvinte(m, true)} ${m >= 20 && (d === 0 || d >= 20) ? 'de ' : ''}mii`) + (n % 1000 ? ` ${unaInCompus(n % 1000, fem)}` : '');
}
const numarCuvinte = (x) => {
  const [i, z] = x.split(',');
  const n = Number(i);
  if (!(n <= 999999999)) return x;
  return inCuvinte(n) + (z ? ` virgulă ${z.length > 2 || (z.length > 1 && z[0] === '0') ? [...z].map((c) => UNITATI[c]).join(' ') : inCuvinte(Number(z))}` : '');
};
// [singular, plural, gen]: 0 = masculin (doi metri), 1 = neutru (două grame, douăzeci și unu de grame), 2 = feminin (o tonă, douăzeci și una de tone)
const UNITATI_MASURA = { mm: ['milimetru', 'milimetri'], cm: ['centimetru', 'centimetri'], dm: ['decimetru', 'decimetri'], m: ['metru', 'metri'], km: ['kilometru', 'kilometri'], mg: ['miligram', 'miligrame', 1], g: ['gram', 'grame', 1], kg: ['kilogram', 'kilograme', 1], q: ['chintal', 'chintale', 1], t: ['tonă', 'tone', 2], l: ['litru', 'litri'], ml: ['mililitru', 'mililitri'], dam: ['decametru', 'decametri'], hm: ['hectometru', 'hectometri'], dal: ['decalitru', 'decalitri'], hl: ['hectolitru', 'hectolitri'], kl: ['kilolitru', 'kilolitri'], dl: ['decilitru', 'decilitri'], cl: ['centilitru', 'centilitri'], h: ['oră', 'ore', 2], min: ['minut', 'minute', 1], s: ['secundă', 'secunde', 2] };
/** Numeralul la neutru: ca femininul („două grame”), dar „douăzeci și unu de grame”, „o sută unu grame”. */
const inCuvinteNeutru = (n) => { const w = inCuvinte(n, true); return n > 1 && n % 10 === 1 && n % 100 !== 11 ? w.replace(/una$/, 'unu') : w; };
const UNITATE = /(\d+)\s*(dam|dal|cm|mm|dm|hm|km|kg|mg|hl|kl|dl|cl|min|m|g|l|ml|q|t|h|s)(?![\p{L}\d])/gu;
const cuDe = (x) => (x >= 20 && (x % 100 === 0 || x % 100 >= 20) ? 'de ' : '');
const lei = (x) => (x === 1 ? 'un leu' : `${inCuvinte(x)} ${cuDe(x)}lei`);
const bani = (x) => (x === 1 ? 'un ban' : `${inCuvinte(x, true)} ${cuDe(x)}bani`);
const LUNI = 'ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie';
/** Prețurile cu virgulă: „2,50 lei” → „doi lei și cincizeci de bani” (fără virgulă, numerele cu lei le citește vocea singură). */
const preturi = (t) => t.replace(/(\d+),(\d{2})\s*lei(?![\p{L}])/gu, (_, l, b) => (Number(b) ? `${lei(Number(l))} și ${bani(Number(b))}` : lei(Number(l))));
/** „1 decembrie” → „întâi decembrie” (dar „cu 1 mai mic” rămâne). */
const intaiLuna = (t) => t.replace(new RegExp(`(^|[^\\d,])1 (${LUNI})(?![\\p{L}])(?!\\s+(?:mic|mare|mult|puțin))`, 'gu'), '$1întâi $2');
/** „7 cm” → „șapte centimetri”, „1 t” → „o tonă”, „21 kg” → „douăzeci și unu de kilograme”. */
const unitatiInCuvinte = (t) => preturi(t).replace(UNITATE, (_, n, u) => {
  const [unu, multe, gen = 0] = UNITATI_MASURA[u];
  const x = Number(n);
  if (x === 1) return `${gen === 2 ? 'o' : 'un'} ${unu}`;
  const nr = gen === 1 ? inCuvinteNeutru(x) : inCuvinte(x, gen === 2);
  return `${nr} ${x >= 20 && (x % 100 === 0 || x % 100 >= 20) ? 'de ' : ''}${multe}`;
});
const FARA_EMOJI = /\p{Extended_Pictographic}|\uFE0F|\u200D/gu;
/** Cum se spune o variantă de răspuns („5” → „Cinci.”, „masă” → „masă.”); '' dacă nu are ce citi (doar emoji). */
const SEMN_SINGUR = { '<': 'Semnul mai mic', '>': 'Semnul mai mare', '=': 'Semnul: egal', '+': 'Semnul plus', '-': 'Semnul minus', '−': 'Semnul minus', '×': 'Semnul ori', ':': 'Semnul împărțit' };
export function variantaRostita(v) {
  const singur = Object.hasOwn(SEMN_SINGUR, String(v).trim()) && SEMN_SINGUR[String(v).trim()]; // hasOwn: „constructor” e un cuvânt, nu Object
  if (singur) return `${singur}.`;
  let t = pronuntaVeche(String(v).replace(FARA_EMOJI, ' '))
    .replace(/(\d)\s*\/\s*(?=\d)/g, '$1 supra ') // fracțiile: „3/4” → „trei supra patru”
    .replace(/(\d)\s*[×·]\s*(?=\d)/g, '$1 ori ')
    .replace(/(\d)(?:\s+:\s+|\s*÷\s*)(?=\d)/g, '$1 împărțit la ')
    .replace(/(\d)\s*[−–]\s*(?=\d)/g, '$1 - ') // minusul tipografic, ca cratima
    .replace(/\s*=\s*/g, ' egal ')
    .replace(/\s*([<>])\s*/g, (_, x) => (x === '<' ? ' mai mic decât ' : ' mai mare decât ')).replace(/\s+/g, ' ').trim();
  if (!/[\p{L}\p{N}]/u.test(t)) return '';
  // unitățile de măsură și ora: le spunem noi (normalizarea vocii le citea englezește: „seven centimeters”)
  t = unitatiInCuvinte(t).replace(/\b(ora) (\d{1,2})\b/gi, (_, o, n) => `${o} ${Number(n) === 1 ? 'unu' : inCuvinte(Number(n), true)}`);
  if (/\d/.test(t) && /^(?:[\d,.\s?-]|plus|minus|ori|împărțit|supra|la|egal|mai|mic|mare|decât|și|sau|sută)*$/iu.test(t)) {
    t = t.replace(/(\d)\.(?=\d{3}\b)/g, '$1').replace(/(\d)\s*-\s*(?=\d)/g, '$1 minus ').replace(/\d+(?:,\d+)?/g, numarCuvinte).replace(/\s+/g, ' ').trim();
    t = t[0].toUpperCase() + t.slice(1);
  }
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

// Cartonașul de recapitulare („Ține minte”) îl citește și profesorul, rând cu rând, pentru cei care nu citesc încă.
// Cum se spune un rând: semnele în cuvinte, numerele în cuvinte, la genul potrivit („2 zeci” → „două zeci”).
// Unde regula generală nu se potrivește, rostirea e scrisă de mână în ROSTIRI_CARD.
const FEMININ = /^(tone|tonă|chintale|secole|milenii|decenii|mii|mie|milioane|zece|zeci|unități|unitate|fețe|față|laturi|latură|colțuri|luni|lună|planete|piese|pătrate|părți|parte|cifre|cifră|litere|literă|sute|sută|bătăi|bătaie|ore|oră|mere|bile|grupuri|zile|zi|silabe|silabă|bancnote|monede|monedă|minute|secunde|secundă|săptămâni|săptămână|pagini|pagină|grame|kilograme|puncte|cuvinte|case|casă|cărți|carte|flori|floare|mașini|mașină|propoziții|propoziție|persoane|persoană|picioare|ouă|creioane|bomboane|bucăți|bucată|felii|felie|linguri|lingură|lingurițe|linguriță|găini|găină|pisici|pisică|fete|fată|rațe|rață|vaci|vacă|oi|oaie|capre|capră)(?!\p{L})/iu;
const NEUTRU = /^(grame|kilograme|miligrame|chintale|minute|puncte|cuvinte|ouă|creioane|picioare|mere|grupuri|colțuri|pătrate|secole|milenii|decenii)(?!\p{L})/iu;
const MASCULIN = /^(ban|bani|euro|eurocenți|eurocent|milion|chintal|secol|mileniu|deceniu|lei|leu|pioni|pion|ani|an|metri|metru|centimetri|centimetru|milimetri|milimetru|kilometri|kilometru|litri|litru|mililitri|mililitru|minut|gram|kilogram|copii|copil|băieți|băiat|câini|câine|pești|pește|elevi|elev|frați|frate|pomi|pom|nori|nor|cai|cal|iepuri|iepure|urși|urs|lupi|lup|pui|ou|punct|cuvânt|creion|măr)(?!\p{L})/iu;
const ROSTIRI_CARD = {
  '1/2 = doime, 1/3 = treime, 1/4 = pătrime (sfert).': 'O doime, o treime, o pătrime, adică un sfert.',
  'Pătrat: P = 4 × latura.': 'La pătrat, perimetrul este de patru ori latura.',
  'Perimetrul = suma tuturor laturilor.': 'Perimetrul este suma tuturor laturilor.',
  'Nu uita unitatea de măsură: cm, m.': 'Nu uita unitatea de măsură: centimetri, metri.',
  'Punctul ( . ): la sfârșit, când spunem ceva.': 'Punctul: la sfârșit, când spunem ceva.',
  'Semnul întrebării ( ? ): la sfârșit, când întrebăm.': 'Semnul întrebării: la sfârșit, când întrebăm.',
  'Linia de dialog ( — ): la început, când vorbește cineva.': 'Linia de dialog: la început, când vorbește cineva.',
  '? + 4 = 10: scădem, 10 − 4 = 6.': 'Ce număr plus patru egal zece? Scădem: zece minus patru egal șase.',
  '? − 5 = 12: adunăm, 12 + 5 = 17.': 'Ce număr minus cinci egal doisprezece? Adunăm: doisprezece plus cinci egal șaptesprezece.',
  '40 − ? = 30: scădem, 40 − 30 = 10. Apoi verificăm!': 'Patruzeci minus ce număr egal treizeci? Scădem: patruzeci minus treizeci egal zece. Apoi verificăm!',
  '6 : 2 = 3 (fiecare primește 3).': 'Șase împărțit la doi egal trei: fiecare primește trei.',
  'sa = a lui, a ei. s-a = ceva s-a întâmplat.': '„Sa”, scris legat, înseamnă: a lui, a ei. „S-a”, cu cratimă: ceva s-a întâmplat.',
  'sau = ori. s-au = s-a întâmplat cu mai mulți.': '„Sau”, scris legat, înseamnă: ori. „S-au”, cu cratimă: s-a întâmplat cu mai mulți.',
  'Încearcă să înlocuiești: s-a ↔ s-au.': 'Încearcă să înlocuiești: s-a cu s-au.',
  'vesel = bucuros, repede = iute.': 'Vesel înseamnă bucuros. Repede înseamnă iute.',
  'Adunăm: numărăm mai departe →': 'Adunăm: numărăm mai departe.',
  'Scădem: numărăm înapoi ←': 'Scădem: numărăm înapoi.',
  '12 + 3 = 15 · 18 − 4 = 14': 'Doisprezece plus trei egal cincisprezece. Optsprezece minus patru egal paisprezece.',
  'Semnul + înseamnă „și încă”.': 'Semnul plus înseamnă: și încă.',
  'În ordine: 0 1 2 3 4 5 6 7 8 9 10': 'În ordine: zero, unu, doi, trei, patru, cinci, șase, șapte, opt, nouă, zece.',
  'Rare: X x, K k, Q q, W w, Y y': 'Literele rare: X, K, Q, W, Y.',
  'L, T, H, E: linii drepte': 'L, T, H, E: linii drepte.',
  'A, V, M, N: și linii oblice': 'A, V, M, N: și linii oblice.',
  'O, C: linii rotunde': 'O, C: linii rotunde.',
  '12 luni: ianuarie … decembrie': 'Douăsprezece luni: de la ianuarie până la decembrie.',
  '6 decembrie – Moș Nicolae; 25 decembrie – Crăciunul': 'Șase decembrie: Moș Nicolae. Douăzeci și cinci decembrie: Crăciunul.',
  'Colinde și Steaua; 31 decembrie – Plugușorul': 'Colinde și Steaua. Treizeci și unu decembrie: Plugușorul.',
  '1 ianuarie – Sorcova': 'Întâi ianuarie: Sorcova.',
  '8 + 5 → 8 + 2 + 3 = 13': 'Opt plus cinci: întâi opt plus doi fac zece, apoi încă trei fac treisprezece.',
  '13 - 5 → 13 - 3 - 2 = 8': 'Treisprezece minus cinci: întâi minus trei fac zece, apoi minus încă doi fac opt.',
  '20 și 4 fac 24.': 'Douăzeci, și încă patru, fac douăzeci și patru.',
  'O zece și unități: 10 și 3 fac 13': 'O zece și unități: zece, și încă trei, fac treisprezece.',
  'Trei zeci fac 30. 30 și 1 fac 31.': 'Trei zeci fac treizeci. Treizeci, și încă unu, fac treizeci și unu.',
  'Punem împreună: 3 și 4 fac 7': 'Punem împreună: trei și patru fac șapte.',
  '⭐ Urgențe – 112': 'Urgențe: unu-unu-doi.',
  'Sun la 112 doar la urgențe adevărate': 'Sun la unu-unu-doi doar la urgențe adevărate.',
  'a: avion · o: ou · u: urs · e: elefant': 'a, ca în avion. o, ca în ou. u, ca în urs. e, ca în elefant.',
  'pom: m · cal: l · urs: s · lup: p': 'Pom se termină cu m. Cal, cu l. Urs, cu s. Lup, cu p.',
  'Două bătăi: ca-să, lu-nă, ra-ță': 'Două bătăi: ca-să, lu-nă, ra-ță.',
  'Trei bătăi: pi-si-că, ba-na-nă': 'Trei bătăi: pi-si-că, ba-na-nă.',
  'O consoană între vocale trece mai departe: ca-să.': 'O consoană între vocale trece mai departe: ca-să.',
  'Două consoane se despart: car-te. Punem cratimă.': 'Două consoane se despart: car-te. Punem cratimă.',
  'Roșu și rotund: 🔴': 'Roșu și rotund: un cerc roșu.',
  'Cubul: zarul 🎲': 'Cubul: ca zarul.',
  'Cuboidul: cutia 📦': 'Cuboidul: ca o cutie.',
  'Sfera: mingea ⚽': 'Sfera: ca mingea.',
  // înregistrat deja așa; de reînregistrat cu „treizeci și una” când avem credite, apoi se șterge rândul acesta
  '31 de litere, de la A la Z': 'Treizeci și unu de litere, de la A la Z.',
  '3. De la cine: Cu drag, Ana · 4. Un desen': 'Trei: de la cine. Cu drag, Ana. Patru: un desen.',
};
const faraEmojiRand = (t) => t.replace(FARA_EMOJI, ' ').replace(/\s+/g, ' ').trim();
const numarRostit = (n, urm) => {
  // „21 de zile” → „douăzeci și una de zile”: genul îl dă substantivul de după „de”
  // „345 mii” → „trei sute patruzeci și cinci de mii” (de la douăzeci în sus, ca în „20 de mii”)
  if (n >= 20 && (n % 100 === 0 || n % 100 >= 20) && /^(?:mii|milioane)(?!\p{L})/u.test(urm)) return `${inCuvinte(n, true)} de`;
  if (n >= 20) urm = urm.replace(/^de\s+/i, '');
  const fem = FEMININ.test(urm);
  if (n === 1 && (fem || MASCULIN.test(urm))) return fem ? 'o' : 'un';
  if (fem && NEUTRU.test(urm)) return inCuvinteNeutru(n);
  return inCuvinte(n, fem && !MASCULIN.test(urm));
};
export function randRostit(r) {
  const brut = String(r).trim();
  if (Object.hasOwn(ROSTIRI_CARD, brut)) return ROSTIRI_CARD[brut];
  let t = faraEmojiRand(brut);
  t = t
    .replace(/(\d)\s*[×·]\s*(?=\d)/g, '$1 ori ')
    .replace(/(\d)\s+:\s+(?=\d)/g, '$1 împărțit la ')
    .replace(/(\d)\s*[−-]\s*(?=\d)/g, '$1 minus ')
    .replace(/\s*[→]\s*/g, ', ')
    .replace(/\s*[←]\s*/g, ' ')
    .replace(/\s*·\s*/g, '. ')
    .replace(/\s+–\s+/g, ': ')
    .replace(/\.?\s+\/\s+/g, '. ')
    .replace(/(\d+)–(\d+)/g, '$1 – $2');
  t = pronuntaVeche(t).replace(/(\d+) – (\d+)/g, (_, a, b) => `de la ${a} la ${b}`);
  t = intaiLuna(unitatiInCuvinte(t));
  t = t.replace(/\d+/g, (x, poz, tot) => numarRostit(Number(x), tot.slice(poz + x.length).trim()));
  t = t.replace(/\s+([,.:;!?])/g, '$1').replace(/([?!]),/g, '$1').replace(/\s+/g, ' ').trim().replace(/[,;:]+$/, '');
  if (!/[\p{L}\p{N}]/u.test(t)) return '';
  t = t[0].toUpperCase() + t.slice(1);
  return /[.!?…]$/.test(t) ? t : `${t}.`;
}
/** Ce citește profesorul de pe cartonaș: titlul (fără ⭐) și rândurile. */
export const cardRostit = (card) => [card.titlu, ...card.randuri].map(randRostit).filter(Boolean);

// Toate replicile care se aud, o singură dată fiecare: { cine, text }.
// cine: B = profesorul (mascota), CM = copilul (băiat), CF = copilul (fată).
export function replici(M) {
  const inainte = litereOpriteAcum();
  faraNumeLitere(!!M.LECTIE?.limba);
  const r = new Map();
  // vechi: textul cu care s-a înregistrat vocea înainte de literele rostite românește (păstrată până se reface)
  // („B.” și „b.” devin amândouă „bâ.”: vechi le ține pe toate)
  const adauga = (cine, t) => {
    const k = `${cine}|${pronunta(t)}`;
    const v = pronuntaVeche(t);
    const e = r.get(k);
    if (e) e.vechi.includes(v) || e.vechi.push(v);
    else r.set(k, { cine, text: pronunta(t), vechi: [v] });
  };
  for (const pas of M.PASI) {
    if (pas.q) {
      adauga('B', pas.q.rostit || pas.q.text);
      for (const v of pas.q.var) if (variantaRostita(v)) adauga('B', variantaRostita(v));
      adauga('B', pas.q.bine);
      adauga('B', pas.q.rau);
    } else if (pas.c === 'C') for (const g of ['M', 'F']) adauga('C' + g, rostire(pas.t, g));
    else for (const g of ['M', 'F', 'P']) adauga('B', rostire(pas.t, g)); // P: profesorul vorbește clasei
    if (pas.s?.card) for (const r of cardRostit(pas.s.card)) adauga('B', r);
    // pasul „urm” (urmărim litera de mână cu degetul): lauda și îndemnul profesorului după „Gata!”
    if (pas.urm) for (const t of [pas.urm.bine, pas.urm.inca]) if (t) for (const g of ['M', 'F', 'P']) adauga('B', rostire(t, g));
  }
  for (const e of M.exercitii?.() || []) {
    adauga('B', e.rostit || e.q);
    for (const v of e.var) if (variantaRostita(v)) adauga('B', variantaRostita(v));
  }
  faraNumeLitere(inainte);
  return [...r.values()];
}

// ---------- unelte pentru tablă (lățimea utilă: 624 × 404 px; x, y = centrul obiectului) ----------
// Un rând de obiecte, așezate la distanțe egale: [cheie, emoji, eticheta].
export function rand(items, y = 110, alt = {}) {
  return items.map(([k, e, l], i) => ({ k, e, l, x: Math.round((624 * (i + 1)) / (items.length + 1)), y, ...alt }));
}
// Un rând de cartonașe cu text: [cheie, text].
export function randCuv(items, y = 110, alt = {}) {
  return items.map(([k, w], i) => ({ k, w, box: true, m: 30, x: Math.round((624 * (i + 1)) / (items.length + 1)), y, ...alt }));
}
// O coloană de cartonașe cu text (pentru pași sau propoziții mai lungi), începând de la y, la distanța dy.
export function coloanaCuv(items, y = 200, alt = {}, dy = 60, x = 312) {
  return items.map(([k, w], i) => ({ k, w, box: true, m: 26, x, y: y + i * dy, ...alt }));
}
// Aceeași listă, cu unele obiecte schimbate (de exemplu luminate sau mutate).
export const cu = (lista, chei, props) => lista.map((o) => ([].concat(chei).includes(o.k) ? { ...o, ...props } : o));
// O bancnotă (1 leu verde, 5 lei mov, 10 lei roșie), desenată ca un cartonaș colorat.
const CULOARE_BANCNOTA = { 1: '#bbf7d0', 5: '#ddd6fe', 10: '#fecdd3' };
export const nota = (k, v, x, y, m = 26) => ({ k, w: `${v} ${v === 1 ? 'LEU' : 'LEI'}`, box: true, bg: CULOARE_BANCNOTA[v], m, x, y });
// Finalul obișnuit al unei lecții.
export const FINAL = { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' };

// Obiectele de numărat stau în grupe de câte 5 (ca pe o tablă de zece): „🍓🍓🍓🍓🍓 🍓🍓🍓”.
// Un șir de cel puțin 6 emoji identice (lipite sau cu câte un spațiu) se rupe din 5 în 5;
// copilul vede dintr-o privire „5 și încă 3”. Aceeași regulă e în games/shared/vizual.js.
const GOL_GRUPA = '\u2002'; // spațiu între grupe
const LIPIT = '\u2060'; // în interiorul grupei: rândul nu se rupe la mijlocul unei grupe
export function grupeCate5(text) {
  if (typeof text !== 'string' || text.length < 6) return text;
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('ro', { granularity: 'grapheme' }).segment(text)].map((s) => s.segment) : [...text];
  const emoji = (g) => /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(g) && !/^[0-9#*]/.test(g);
  let out = '';
  for (let i = 0; i < seg.length;) {
    const g = seg[i];
    if (!emoji(g)) { out += g; i++; continue; }
    let j = i + 1, n = 1, cap = i + 1;
    while (j < seg.length) {
      if (seg[j] === g) { n++; j++; cap = j; continue; }
      if (seg[j] === ' ' && seg[j + 1] === g) { j++; continue; }
      break;
    }
    if (n < 6) { out += seg.slice(i, cap).join(''); i = cap; continue; }
    for (let k = 0; k < n; k++) out += (k ? (k % 5 === 0 ? GOL_GRUPA : LIPIT) : '') + g;
    i = cap;
  }
  return out;
}
