// 🏕️ Cercetaș: cum să fii în siguranță și să te descurci în natură, pe vârste (3 ani … clasa a IV-a). Nucleul comun
// (în browser, pe server și în teste): nivelurile, temele, notarea mini-testului și regulile de siguranță ale textelor.
//
// Un nivel (date/<nivel>.mjs) are câteva teme; o temă are:
//   { tema: <id din TEME>, id?: <cheia, când tema apare de două ori în nivel>, titlu, clip: <id din clipuri.mjs>,
//     fise: [{ titlu, text, scena }]   (cel puțin 3; scena = desenul, ca la ilustrațiile poveștilor: „@padure 🧒 👩 🌳”),
//     quiz: [{ q, v: [variante], c: indexul corect, e?: [desenele variantelor, la 3–5 ani] }]  (3–5 întrebări) }
// plus WEEKEND: „Cercetașul de weekend”, o idee de făcut afară, cu familia ({ titlu, text, pasi: [...] }).
// Cercetașul NU învață copilul să folosească cuțitul, bricheta, chibriturile sau focul și nici să bea apă negândită:
// lucrurile periculoase sunt „treaba adultului, tu te uiți sau ajuți” (verificat în test/cercetas.test.js).

export const NIVELURI = {
  g3: { nume: '3 ani', lung: 'Grădiniță, 3 ani', mic: true },
  g4: { nume: '4 ani', lung: 'Grădiniță, 4 ani', mic: true },
  g5: { nume: '5 ani', lung: 'Grădiniță, 5–6 ani', mic: true },
  cp: { nume: 'CP', lung: 'Clasa pregătitoare', clasa: 0 },
  c1: { nume: 'clasa I', lung: 'Clasa I', clasa: 1 },
  c2: { nume: 'clasa a II-a', lung: 'Clasa a II-a', clasa: 2 },
  c3: { nume: 'clasa a III-a', lung: 'Clasa a III-a', clasa: 3 },
  c4: { nume: 'clasa a IV-a', lung: 'Clasa a IV-a', clasa: 4 },
};
export const ORDINE = ['g3', 'g4', 'g5', 'cp', 'c1', 'c2', 'c3', 'c4'];
export const eMic = (nivel) => !!NIVELURI[nivel]?.mic;
export const nivelDupaVarsta = (v) => (Number(v) <= 3 ? 'g3' : Number(v) === 4 ? 'g4' : 'g5');
export const nivelDupaClasa = (c) => ['cp', 'c1', 'c2', 'c3', 'c4'][Math.max(0, Math.min(4, Number(c) || 0))];

/**
 * Nivelurile pe care le poate deschide un copil: cel mic (3–6 ani), toate nivelurile grădiniței (la 6 ani și CP);
 * școlarul, de la CP până la clasa lui (plus 5 ani, la CP).
 */
export function niveluriCopil({ mic = false, varsta = null, clasa = 0 } = {}) {
  if (mic) return Number(varsta) >= 6 ? ['g3', 'g4', 'g5', 'cp'] : ['g3', 'g4', 'g5'];
  const i = ORDINE.indexOf(nivelDupaClasa(clasa));
  return ORDINE.slice(Math.max(2, i === 3 ? 2 : 3), i + 1);
}

// Temele (aceleași la toate nivelurile, cu fișe pe vârstă). icon = cheia desenului (pictograma din ilustrații
// sau o piesă din piese.mjs); insigna: numele insignei de cercetaș pentru temă (și abțibildul din album).
export const TEME = {
  siguranta: { nume: 'Rămân în siguranță', icon: '🧑‍🤝‍🧑', insigna: 'Cercetașul atent', culoare: '#e07a6a' },
  vreme: { nume: 'Vremea și hainele', icon: '☔', insigna: 'Cercetașul pregătit', culoare: '#6fa8dc' },
  'apa-hrana': { nume: 'Apa și mâncarea', icon: 'bidon', insigna: 'Cercetașul sănătos', culoare: '#3f8fd0' },
  animale: { nume: 'Insecte și animale', icon: '🐝', insigna: 'Prietenul animalelor', culoare: '#f2c46d' },
  orientare: { nume: 'Orientarea', icon: '🧭', insigna: 'Cercetașul cu busolă', culoare: '#7fb38f' },
  rucsac: { nume: 'Rucsacul', icon: '🎒', insigna: 'Rucsacul gata', culoare: '#c9634f' },
  noduri: { nume: 'Nodurile', icon: '🪢', insigna: 'Meșterul nodurilor', culoare: '#b28fd1' },
  tabara: { nume: 'Tabăra, cu un adult', icon: '⛺', insigna: 'Cercetașul de tabără', culoare: '#f0a36b' },
  'prim-ajutor': { nume: 'Primul ajutor', icon: 'trusa', insigna: 'Micul salvator', culoare: '#3b9a5a' },
  urme: { nume: 'Urme și observații', icon: '🔍', insigna: 'Detectivul naturii', culoare: '#a36a3d' },
  natura: { nume: 'Natura curată', icon: '🌳', insigna: 'Ocrotitorul naturii', culoare: '#5d9e4e' },
  cerul: { nume: 'Cerul nopții', icon: '🔭', insigna: 'Cercetașul stelelor', culoare: '#33467f' },
};

export const BANI_TEMA = 3; // bănuți la prima insignă a unei teme, pe un nivel (doar școlarii, acasă)
export const PLAFON_ZI = 4; // câte insigne pe zi aduc bănuți

/** Cheia unei teme într-un nivel (o temă poate apărea de două ori la un nivel, cu id propriu: c2 „capuse”). */
export const idTema = (t) => t.id || t.tema;

/** Pragul insignei: cel puțin 60% din răspunsuri bune (2 din 3, 3 din 4, 3 din 5). */
export const prag = (total) => Math.ceil(total * 0.6);

/** Notează răspunsurile (indicii aleși) la mini-testul unei teme. Întoarce null dacă răspunsurile nu se potrivesc. */
export function noteaza(tema, raspunsuri) {
  const q = tema?.quiz || [];
  if (!Array.isArray(raspunsuri) || raspunsuri.length !== q.length || !q.length) return null;
  let corecte = 0;
  for (let i = 0; i < q.length; i++) {
    const r = raspunsuri[i];
    if (!Number.isInteger(r) || r < 0 || r >= q[i].v.length) return null;
    if (r === q[i].c) corecte++;
  }
  return { corecte, total: q.length, insigna: corecte >= prag(q.length) };
}

// ------------------------------------------------------------------ siguranța textelor
const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** Cuvintele care apar doar într-o propoziție care spune că le folosește / le face un adult. */
export const DOAR_CU_ADULT = [
  [/\bcutit/, 'cuțit'], [/\bbrichet/, 'brichetă'], [/\bchibrit/, 'chibrit'], [/\baprin[dsz]/, 'aprinde'],
  [/\bfoc(ul)?\b/, 'foc'], [/\bfierb/, 'fierbe'], [/\bbisturiu|\bbriceag|\btopor|\bfierastr/, 'unelte tăioase'],
];
/** Ce nu apare deloc (niciun sfat nu cere așa ceva). */
export const INTERZISE = [
  [/\b(bea|bei|bem|beti)\b[^.!?]*\b(izvor|parau|rau|lac|balta)\b/, 'apă negândită de băut'],
  [/\b(mananca|manaci|gusta|gustam)\b[^.!?]*\b(ciuperc|bobit|frunz|plant|fruct)/, 'mâncat din natură'],
  [/\bsuge\w*\b[^.!?]*\bvenin|\bcresta\w*\b|\btaie\w*\b[^.!?]*\b(muscatur|piele)/, 'prim ajutor periculos'],
];
/** Propoziția spune că lucrul periculos e treaba adultului? */
const cuAdult = (p) => /\badult|\bparinte|\bmam(a|ei)\b|\btat(a|ei)\b|\bsalvator|\bsalvamont|\bpompier|\binvatat/.test(p) || /\bnu\b|\bniciodata\b|\bdeloc\b/.test(p);

/** Erorile de siguranță dintr-un text (lista goală = e bun). */
export function verificaText(text) {
  const err = [];
  for (const p of fara(text).split(/(?<=[.!?…])\s+|\n/)) {
    for (const [re, ce] of DOAR_CU_ADULT) if (re.test(p) && !cuAdult(p)) err.push(`„${ce}” fără adult: ${p.slice(0, 90)}`);
    for (const [re, ce] of INTERZISE) if (re.test(p) && (ce === 'prim ajutor periculos' || !cuAdult(p))) err.push(`${ce}: ${p.slice(0, 90)}`);
  }
  return err;
}

/** Toate textele unei teme (pentru verificări și pentru vocea lui Kooli). */
export const texteTema = (t) => [t.titlu, ...t.fise.flatMap((f) => [f.titlu, f.text]), ...t.quiz.flatMap((q) => [q.q, ...q.v])];

/** Durata unui cadru de clip, în secunde: cât să se citească textul din bulă, liniștit. */
export const durataCadru = (text) => Math.max(4, Math.min(8, 1.6 + String(text || '').length * 0.055));
