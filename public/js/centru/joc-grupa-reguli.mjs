// 🎲 Jocul grupei: regulile fără ecran (pregătirea întrebărilor zilei și a cărților de memorie, pe niveluri),
// separate de public/js/centru/joc-grupa.js ca să le poată verifica și testele (test/joc-grupa.test.js).
// Jocurile din v3 (ce lipsește, câte puneți, mai multe, labirintul, sunetul, ce facem când…) se fac în joc-grupa-v3.mjs.
import { fondSaptamana, genereazaV3, jocuriV3Azi } from './joc-grupa-v3.mjs';

export const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
};
const CIFRE = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
const NUMERE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece'];
/** „🍎 mărul” → { emoji: '🍎', nume: 'mărul' } (forma scurtă din fișierele de conținut). */
export const desparte = (s) => { const k = s.indexOf(' '); return { emoji: s.slice(0, k), nume: s.slice(k + 1) }; };

// Ordinea zilei: numerele sunt cele 8 întrebări de până acum (0–7), cuvintele sunt jocurile noi ale zilei;
// „v3a” și „v3b” sunt cele două jocuri v3 ale zilei, după grupă (PROGRAM_V3 din joc-grupa-v3.mjs).
// La „scurt”, ele iau locul întrebării a treia și al numărătorii (care rămân în „lung”).
const ORDINE = {
  scurt: [0, 'ordoneaza', 'v3a', 4, 'sorteaza', 'v3b', 'model', 7],
  lung: [0, 1, 'ordoneaza', 2, 3, 'v3a', 4, 'sorteaza', 5, 6, 'v3b', 'model', 7],
};
const PERECHI = { mica: 3, mijlocie: 4, mare: 6 }; // 6 / 8 / 12 cărți
export const ETICHETE = { ordoneaza: '🧩 Ordonează povestea', sorteaza: '🧺 Sortează', model: '🔁 Continuă modelul' };

/** Un joc nou al zilei, potrivit grupei. `zi` (1–5) alege modelul AAB sau ABB la grupa mijlocie. */
export function pregatesteNou(fel, q, nivel, zi = 1) {
  if (fel === 'ordoneaza') {
    let pasi = q.pasi.map(desparte);
    // 3 cartonașe la grupa mică: din 4, fără cel ales (q.mica, altfel al treilea); din 5–6 (poveștile de 5–6 ani),
    // începutul, mijlocul și sfârșitul
    if (nivel === 'mica' && pasi.length === 4) pasi = pasi.filter((_, k) => k !== (q.mica ?? 2));
    else if (nivel === 'mica' && pasi.length > 4) pasi = [0, Math.floor(pasi.length / 2), pasi.length - 1].map((k) => pasi[k]);
    let ordine;
    do { ordine = amesteca(pasi.map((_, k) => k)); } while (ordine.every((x, k) => x === k));
    return { fel, intrebare: q.intrebare, pasi, ordine };
  }
  if (fel === 'sorteaza') {
    const cate = { mica: 2, mijlocie: 3 }[nivel] || (q.cosuri.length > 2 ? 3 : 4); // câte imagini în fiecare coș (cel mult 9)
    const cosuri = q.cosuri.slice(0, nivel === 'mare' ? 3 : 2).map((c) => ({ ...desparte(c[0]), obiecte: c.slice(1, cate + 1).map(desparte) }));
    const obiecte = amesteca(cosuri.flatMap((c, k) => c.obiecte.map((o) => ({ ...o, cos: k }))));
    // cu un coș mai puțin, întrebarea care numește coșurile („A, B sau C?”) le numește doar pe cele rămase („A sau B?”)
    const trei = cosuri.length < q.cosuri.length && q.intrebare.match(/^(.+?), (.+) sau .+\?$/);
    return { fel, intrebare: trei ? `${trei[1]} sau ${trei[2]}?` : q.intrebare, cosuri, obiecte };
  }
  if (fel === 'model') {
    const piese = q.piese.map(desparte);
    const tip = nivel === 'mica' ? 'AB' : nivel === 'mijlocie' ? (zi % 2 ? 'AAB' : 'ABB') : 'ABC';
    const unit = [...tip].map((c) => 'ABC'.indexOf(c));
    const n = unit.length * 2 + Math.floor(Math.random() * unit.length); // două modele întregi și o bucată
    const raspuns = unit[n % unit.length];
    const variante = amesteca(nivel === 'mica' ? [0, 1] : [0, 1, 2]).map((k) => ({ ...piese[k], bun: k === raspuns }));
    return {
      fel, tip, intrebare: q.intrebare || 'Ce urmează? Continuați șirul!',
      sir: Array.from({ length: n }, (_, k) => piese[unit[k % unit.length]].emoji),
      variante, corect: variante.findIndex((x) => x.bun),
      indiciu: `Spunem șirul cu voce tare: ${unit.map((k) => piese[k].nume).join(', ')}…`,
    };
  }
  return null;
}

/**
 * Întrebările zilei, potrivite grupei: la grupa mică fără cele de nivel 3; variantele amestecate de fiecare dată.
 * Cu `noi` (jocurile noi ale zilei: { ordoneaza, sorteaza, model }) intră și ele, în ordinea „scurt” (8) sau „lung” (toate),
 * împreună cu cele două jocuri v3 ale zilei. `v3` = { fond (imaginile săptămânii), saptamana }.
 */
export function pregateste(intrebari, nivel, noi = null, lungime = 'lung', zi = 1, v3 = {}) {
  const potrivita = (q) => nivel !== 'mica' || !q.nivel || q.nivel < 3;
  let alese = intrebari;
  if (noi) {
    const ordine = ORDINE[lungime === 'scurt' ? 'scurt' : 'lung'];
    // la „scurt”, o întrebare prea grea pentru grupa mică e înlocuită cu una dintre cele rămase pe dinafară
    const rezerva = intrebari.map((_, k) => k).filter((k) => !ordine.includes(k) && intrebari[k].fel !== 'misca' && potrivita(intrebari[k]));
    const azi = jocuriV3Azi(nivel, zi);
    const ctx = { fond: v3.fond || fondSaptamana(noi), saptamana: v3.saptamana || '', zi, folosite: new Set() };
    alese = ordine.map((x) => {
      if (x === 'v3a' || x === 'v3b') return genereazaV3(azi[x === 'v3a' ? 0 : 1], nivel, ctx);
      if (typeof x !== 'number') return noi[x] && { fel: x, ...noi[x] };
      const q = intrebari[x];
      return !q || potrivita(q) || lungime !== 'scurt' || !rezerva.length ? q : intrebari[rezerva.shift()];
    }).filter(Boolean);
  }
  return alese.filter(potrivita).map((q) => {
    if (q.v3) return q;
    if (ETICHETE[q.fel]) return pregatesteNou(q.fel, q, nivel, zi);
    if (q.fel === 'alege') {
      const v = amesteca(q.variante.map((x, k) => ({ ...x, bun: k === q.corect })));
      return { ...q, variante: v, corect: v.findIndex((x) => x.bun) };
    }
    if (q.fel === 'adevarat') return { ...q, intrebare: q.afirmatie, variante: [{ emoji: '👍', nume: 'Adevărat' }, { emoji: '👎', nume: 'Nu e adevărat' }], corect: q.corect ? 0 : 1 };
    if (q.fel === 'numara') {
      const n = q.raspuns;
      const altele = amesteca([n - 2, n - 1, n + 1, n + 2].filter((x) => x >= 1 && x <= 10 && x !== n)).slice(0, 2);
      const v = amesteca([n, ...altele]).map((x) => ({ emoji: CIFRE[x], nume: NUMERE[x], bun: x === n }));
      return { ...q, variante: v, corect: v.findIndex((x) => x.bun), indiciu: q.indiciu || 'Numărăm încet, cu degetul, de la stânga.' };
    }
    return { ...q };
  });
}

/**
 * Cărțile de memorie: `PERECHI[nivel]` perechi, fiecare de două ori, amestecate. `fel` (SARCINI r. 299):
 *  - „la-fel”: două cărți la fel, din perechile săptămânii;
 *  - „umbra”: imaginea și umbra ei (aceeași imagine, neagră), din perechile săptămânii;
 *  - „pui”: mama și puiul (MAMA_PUI; desenul puiului e cel al mamei, mai mic, sau al lui, unde există).
 * `fete[k]`: 0 = prima carte a perechii (imaginea, mama), 1 = a doua (umbra, puiul).
 */
export function pregatesteMemorie(perechi, nivel, fel = 'la-fel') {
  const sursa = fel === 'pui' ? MAMA_PUI : perechi;
  const alese = amesteca(sursa).slice(0, PERECHI[nivel] || 4).map((x) => (fel === 'pui' ? { ...desparte(x[0]), pui: desparte(x[1]) } : desparte(x)));
  const carti = amesteca([...alese.keys(), ...alese.keys()]);
  const vazut = new Set();
  const fete = carti.map((p) => (vazut.has(p) ? 1 : (vazut.add(p), 0)));
  return { perechi: alese, carti, fete, fel };
}
export const FELURI_MEMORIE = { 'la-fel': '🃏 La fel', umbra: '🌑 Imagine + umbră', pui: '🐣 Mamă + pui' };
/** 🐣 Mama și puiul (animalele de la fermă și din pădure); fiecare are desenul lui în pictograme. */
export const MAMA_PUI = [
  ['🐔 găina', '🐣 puiul'], ['🐄 vaca', '🐄 vițelul'], ['🐑 oaia', '🐑 mielul'], ['🐐 capra', '🐐 iedul'], ['🐎 iapa', '🐎 mânzul'],
  ['🐖 scroafa', '🐖 purcelul'], ['🦆 rața', '🦆 bobocul'], ['🐈 pisica', '🐈 pisoiul'], ['🐕 cățeaua', '🐕 cățelul'],
  ['🐇 iepuroaica', '🐇 iepurașul'], ['🐻 ursoaica', '🐻 ursulețul'],
];

/** 🧩 „Ordonează cu 5” pentru grupa mare (spre sfârșitul anului): întâmplări de zi cu zi și din natură, în 5 pași. */
export const ORDONEAZA_5 = [
  { intrebare: 'Cum iese puiul din ou?', pasi: ['🐔 Găina face un ou.', '🥚 Găina stă pe ou și îl ține la cald.', '🐣 Oul crapă.', '🐥 Iese puiul, ud și mic.', '🐤 Puiul crește și ciugulește boabe.'] },
  { intrebare: 'Cum crește floarea-soarelui?', pasi: ['🌰 Punem sămânța în pământ.', '💧 Udăm pământul.', '🌱 Răsare o plantă mică.', '🌿 Planta crește și face frunze.', '🌻 Floarea se deschide.'] },
  { intrebare: 'Ce facem dimineața, înainte de grădiniță?', pasi: ['🛏️ Ne trezim.', '🪥 Ne spălăm pe dinți.', '👕 Ne îmbrăcăm.', '🥣 Mâncăm micul dejun.', '🎒 Plecăm la grădiniță.'] },
  { intrebare: 'Cum ne spălăm pe mâini?', pasi: ['🚰 Dăm drumul la apă.', '💧 Ne udăm mâinile.', '🧼 Ne frecăm cu săpun.', '🫧 Clătim spuma.', '🧻 Ne ștergem mâinile.'] },
  { intrebare: 'Cum ajunge mărul în coș?', pasi: ['🌸 Primăvara, mărul înflorește.', '🌳 Florile cad, iar pe ramuri apar mere mici.', '🍏 Merele cresc toată vara.', '🍎 Toamna, merele se coc.', '🧺 Culegem merele în coș.'] },
  { intrebare: 'Cum ajunge pâinea pe masă?', pasi: ['🌾 Grâul crește pe câmp.', '🚜 Fermierul strânge grâul.', '🥣 Din boabe se face făina.', '👩‍🍳 Brutarul frământă aluatul și îl coace.', '🍞 Pâinea caldă ajunge pe masă.'] },
  { intrebare: 'Ce se întâmplă de dimineața până seara?', pasi: ['🌅 Dimineața răsare soarele.', '☀️ La prânz, soarele e sus pe cer.', '🌇 Seara, soarele apune.', '🌙 Noaptea apare luna.', '😴 Dormim până dimineață.'] },
  { intrebare: 'Cum facem un om de zăpadă?', pasi: ['❄️ Ninge mult.', '🧤 Ne punem mănușile și ieșim afară.', '⚪ Rostogolim bulgări mari de zăpadă.', '⛄ Îi punem unul peste altul.', '🧣 Îi dăm un fular.'] },
  { intrebare: 'Cum se face fluturele?', pasi: ['🍃 Fluturele lasă un ouț pe o frunză.', '🐛 Din ou iese o omidă.', '🌿 Omida mănâncă multe frunze și crește.', '🪺 Omida se învelește și doarme mult.', '🦋 Iese un fluture.'] },
  { intrebare: 'Cum ne pregătim de culcare?', pasi: ['🛁 Facem baie.', '🦷 Ne spălăm pe dinți.', '👖 Ne punem pijamaua.', '📖 Ascultăm o poveste.', '😴 Adormim.'] },
];
/** O rundă „Ordonează cu 5”: `cate` întâmplări diferite, cu cartonașele amestecate. */
export const rundaOrdoneaza5 = (cate = 3) => amesteca(ORDONEAZA_5).slice(0, cate).map((q) => ({ ...pregatesteNou('ordoneaza', q, 'mare'), cinci: true }));

